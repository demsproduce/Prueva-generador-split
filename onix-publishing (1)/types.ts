export interface Contributor {
  id: string;
  legalName: string;
  alias: string;
  email: string;
  phone: string;
  pro: string;
  ipi: string;
  writerShare: number;
  publisherName: string;
  publisherPro: string;
  publisherIpi: string;
  publisherShare: number;
  hasPublisher?: boolean;
}

export interface SplitSheet {
  workTitle: string;
  creationDate: string;
  alternateTitles: string;
  contributors: Contributor[];
}