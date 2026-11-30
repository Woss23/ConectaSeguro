// Andre Elias Lemos Caputo - RA 10414551
// Paulo Cezar - RA 10780379
// Pedro Morais da Silva - RA 10771425
// Rafael Henrique Woss - RA 10771377

import { NextResponse } from "next/server";
import golpes from "../../../../data/golpes.json";

export function GET(request, { params }) {
  const indice = golpes.findIndex((item) => item.id === params.id);

  if (indice === -1) {
    return NextResponse.json({ erro: "Golpe não encontrado" }, { status: 404 });
  }

  const anterior = indice > 0 ? golpes[indice - 1].id : null;
  const proximo = indice < golpes.length - 1 ? golpes[indice + 1].id : null;

  return NextResponse.json({ ...golpes[indice], anterior, proximo });
}
