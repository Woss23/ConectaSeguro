// Andre Elias Lemos Caputo - RA 10414551
// Paulo Cezar - RA 10780379
// Pedro Morais da Silva - RA 10771425
// Rafael Henrique Woss - RA 10771377

import { NextResponse } from "next/server";
import golpes from "../../../data/golpes.json";

export function GET() {
  return NextResponse.json(golpes);
}