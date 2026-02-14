interface DaumPostcodeData {
  roadAddress: string;
  jibunAddress: string;
  zonecode: string;
}

interface DaumPostcode {
  new (options: {
    oncomplete: (data: DaumPostcodeData) => void;
    width?: string;
    height?: string;
  }): { open: () => void; embed: (element: HTMLElement) => void };
}

interface Window {
  daum: {
    Postcode: DaumPostcode;
  };
}
