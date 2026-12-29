import {
  Tailwind, Document, Footer, Row, Column, Text, Logo, DocumentTitle,
  DocumentNumber, DocumentDate, Atcud, Issuer, Customer, Payment, Items,
  Totals, Notes, AmountInWords, BankAccounts, LegalNotes, PageNumber, CopyLabel,
} from "@veroao/invoice"

// Para quem vende por medida (mármores, caixilharia, marcenaria, tectos): logótipo e emitente à
// esquerda, cliente à direita, filete preto, faixa de dados e uma linha fina por artigo. A coluna
// "Medidas" mostra os detalhes da linha (ex.: "3,33 × 0,65 m (2,16 m²)") e o preço é o de cada peça.
const config = {
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#111111",
        muted: "#5F6368",
        line: "#CFCFCF",
      },
      fontFamily: { sans: ["Helvetica"] },
    },
  },
}

const label = "text-[9px] font-bold mb-[4px] pb-[4px] border-b border-line"

export default function Obra() {
  return (
    <Tailwind config={config}>
      <Document className="bg-background font-sans text-foreground px-[50px] pt-[40px]">
        <Row className="items-start justify-between">
          <Logo className="h-[74px]" fallback="none" />
          <PageNumber className="text-[9px] text-muted" />
        </Row>

        <Row className="mt-[16px] gap-[40px] items-start">
          <Issuer
            label=""
            taxIdLabel="Nº de Contribuinte:"
            className="text-[10px] gap-[3px] flex-1"
            nameClassName="text-[11.5px] font-bold"
          />
          <Customer
            label="Cliente"
            taxIdLabel="Nº de Contribuinte:"
            className="text-[10px] gap-[3px] flex-1"
            labelClassName="text-[9px] font-bold text-muted mb-[2px]"
            nameClassName="text-[11.5px] font-bold"
          />
        </Row>

        <Row className="mt-[26px] pb-[7px] items-end justify-between border-b-[2.5px] border-foreground">
          <DocumentTitle className="text-[18px] font-bold" />
          <CopyLabel className="text-[9.5px] font-bold" />
        </Row>

        <Row className="mt-[12px] mb-[14px] gap-[14px]">
          <Column className="flex-[1.3]">
            <Text className={label}>Nº do documento</Text>
            <DocumentNumber className="text-[10.5px] font-bold" />
          </Column>
          <Column className="flex-1">
            <Text className={label}>Data de emissão</Text>
            <DocumentDate className="text-[10px]" />
          </Column>
          <Column className="flex-[1.6] items-end">
            <Atcud prefix="ATCUD:" className="text-[10px] text-right mt-[17px]" />
          </Column>
        </Row>

        <Items
          className="text-[9.5px]"
          headerClassName="text-[9px] font-bold py-[7px] border-t-[1.25px] border-b border-foreground"
          rowClassName="py-[6px] border-b-[0.75px] border-line"
          showCurrency={false}
          columns={[
            { field: "description", label: "Descrição", width: 3.1 },
            { field: "details", label: "Medidas", width: 1.9 },
            { field: "quantity", label: "Quant.", width: 0.7 },
            { field: "unitPrice", label: "Pr. unitário", width: 1.25 },
            { field: "lineDiscount", label: "Desc.", width: 0.7 },
            { field: "taxRate", label: "IVA", width: 0.8 },
            { field: "lineTotal", label: "Total", width: 1.35 },
          ]}
        />

        <Row className="mt-[20px] gap-[36px] items-start">
          <Column className="gap-[9px] flex-[1.1]">
            <AmountInWords label="Por extenso" className="text-[9.5px]" labelClassName="text-[9px] font-bold text-muted" />
            <Notes label="Observações" className="text-[9.5px]" labelClassName="text-[9px] font-bold text-muted" />
            <Payment label="Pagamento" className="text-[9.5px]" labelClassName="text-[9px] font-bold text-muted" />
          </Column>
          <Totals
            className="text-[10px] pt-[8px] border-t-[1.25px] border-foreground flex-1"
            totalLabel="Total a pagar"
            ruleClassName="border-line"
            totalClassName="text-[14px] font-bold"
          />
        </Row>

        <BankAccounts
          label="Dados bancários"
          layout="table"
          className="text-[9.5px] mt-[20px]"
          labelClassName="text-[9px] font-bold mb-[4px]"
          headerClassName="text-[9px] font-bold text-muted"
          gridClassName="border-[0.75px] border-line"
        />
        <LegalNotes parts={["exemptions", "legal"]} className="text-[9px] leading-[1.35] text-muted mt-[12px] gap-[2px]" />

        <Footer className="px-[50px] justify-center h-[30px] border-t border-line">
          <Text className="text-[9px] text-muted text-center">{"{{org.name}} · {{org.website}}"}</Text>
        </Footer>
      </Document>
    </Tailwind>
  )
}
