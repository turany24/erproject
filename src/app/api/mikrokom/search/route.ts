/**
 * Mikrokom müşteri arama API.
 * searchKey = vergi numarası (10 veya 11 hane) ile tam eşleşme için kullanılır.
 * Yalnızca 10/11 haneli sayı girildiğinde arama yapılır.
 */

import { NextRequest, NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import { mikrokomEnv } from "@/lib/env"
import type { MikrokomSuggestion } from "@/types/mikrokom.types"

export const dynamic = "force-dynamic"

const MIKROKOM_AUTH_URL =
  "https://portal.mikrokomdonusum.com/accounting/api/auth/signin"
const MIKROKOM_SEARCH_URL =
  "https://portal.mikrokomdonusum.com/accounting/api/externalCustomer/externalCustomers"

const VERGI_NO_REGEX = /^\d{10}$|^\d{11}$/

function transformCustomer(customer: {
  recordId: number
  vknTckn?: string
  title?: string
  formattedName?: string
  city?: string
  taxOffice?: string
  externalCustomerAddressList?: Array<{
    defaultAddress?: boolean
    cityName?: string
    citySubdivisionName?: string
    streetName?: string
    postalAddressRoom?: string
    postalZone?: string
  }>
}): MikrokomSuggestion {
  const defaultAddress =
    customer.externalCustomerAddressList?.find((a) => a.defaultAddress) ||
    customer.externalCustomerAddressList?.[0]
  return {
    recordId: customer.recordId,
    vknTckn: customer.vknTckn ?? "",
    title: customer.title ?? customer.formattedName ?? "",
    city: customer.city ?? defaultAddress?.cityName ?? "",
    taxOffice: customer.taxOffice ?? "",
    address: defaultAddress
      ? {
          cityName: defaultAddress.cityName ?? "",
          citySubdivisionName: defaultAddress.citySubdivisionName ?? "",
          streetName: defaultAddress.streetName ?? "",
          postalAddressRoom: defaultAddress.postalAddressRoom ?? "",
          postalZone: defaultAddress.postalZone ?? "",
        }
      : undefined,
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    })
    if (!token) {
      return NextResponse.json(
        { error: "Yetkisiz", customers: [] },
        { status: 401 }
      )
    }

    const searchKey = request.nextUrl.searchParams.get("searchKey")?.trim() ?? ""

    if (!VERGI_NO_REGEX.test(searchKey)) {
      return NextResponse.json({ customers: [] })
    }

    const { username, password } = mikrokomEnv
    if (!username || !password) {
      return NextResponse.json({ customers: [] })
    }

    const authRes = await fetch(MIKROKOM_AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    })
    if (!authRes.ok) {
      return NextResponse.json({ customers: [] })
    }

    const authData = (await authRes.json()) as {
      token?: { accessToken?: string }
      accessToken?: string
      token?: string
    }
    const accessToken =
      authData.token?.accessToken ?? authData.accessToken ?? authData.token
    if (!accessToken) {
      return NextResponse.json({ customers: [] })
    }

    const searchRes = await fetch(MIKROKOM_SEARCH_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        searchKey,
        type: "externalCustomer",
        checkGibUser: true,
      }),
      cache: "no-store",
    })
    if (!searchRes.ok) {
      return NextResponse.json({ customers: [] })
    }

    const customers = (await searchRes.json()) as unknown[]
    const suggestions: MikrokomSuggestion[] = customers.map((c) =>
      transformCustomer(c as Parameters<typeof transformCustomer>[0])
    )

    return NextResponse.json({ customers: suggestions })
  } catch {
    return NextResponse.json({ customers: [] })
  }
}
