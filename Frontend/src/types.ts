export enum NavItem {
  Overview = 'Overview',
  OperatorPerformance = 'OperatorPerformance',
  GISMap = 'GISMap',
  Partners = 'Partners',
  DataEntry = 'DataEntry',
  Settings = 'Settings',
}

export enum ComplianceStatus {
  Compliant = 'Compliant',
  UnderReview = 'Under Review',
  NonCompliant = 'Non Compliant',
}

export interface Operator {
  id: string;
  name: string;
  province: string;
  district: string;
  licenseId: string;
  kpiScore: number;
  status: ComplianceStatus;
  metrics: {
    waterQuality: number;
    reliability: number;
    om: number;
  };
  lat: number;
  lng: number;
}

export interface Partner {
  id: string;
  name: string;
  country: string;
  countryFlag: string;
  areas: string[];
  commitment: number;
  technicalSupport: string;
  activePhases: number[]; // 0-4
}
