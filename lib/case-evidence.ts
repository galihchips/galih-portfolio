export type EvidenceDevice = "desktop" | "mobile";

export type EvidenceScreenshot = {
  src: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
};

export type CaseEvidence = Partial<Record<EvidenceDevice, readonly EvidenceScreenshot[]>>;

export const caseEvidence: Partial<Record<string, CaseEvidence>> = {
  "ifgpay-hub": {
    desktop: [
      {
        src: "/portfolio/01-IFGPay-Hub-Payment-Transactions.jpg",
        caption: "Payment transactions",
        alt: "IFGPay Hub payment search filters and transaction statuses, with sensitive values obscured",
        width: 2048,
        height: 1227,
      },
      {
        src: "/portfolio/02-IFGPay-Hub-Transaction-Detail.jpg",
        caption: "Transaction detail",
        alt: "IFGPay Hub invoice and payment details, with sensitive values obscured",
        width: 2048,
        height: 1227,
      },
      {
        src: "/portfolio/03-IFGPay-Hub-Disbursement-Header-Report.jpg",
        caption: "Disbursement report",
        alt: "IFGPay Hub disbursement report filters and approval statuses, with sensitive values obscured",
        width: 2048,
        height: 1227,
      },
    ],
  },
};
