export interface AffidavitData {
  fullName: string;
  nickname: string;
  dateBengali: string;
  serialNumber: string;
  selectedSins: string[];
  customSins: string[];
  selectedPledges: string[];
  customPledges: string[];
  penaltyFeast: string;
  witnessName: string;
}

export interface PresetOption {
  id: string;
  text: string;
  category?: string;
  emoji?: string;
}
