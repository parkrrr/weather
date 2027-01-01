/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

type UtilRequiredKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

export enum StateTerritoryCode {
  AL = "AL",
  AK = "AK",
  AS = "AS",
  AR = "AR",
  AZ = "AZ",
  CA = "CA",
  CO = "CO",
  CT = "CT",
  DE = "DE",
  DC = "DC",
  FL = "FL",
  GA = "GA",
  GU = "GU",
  HI = "HI",
  ID = "ID",
  IL = "IL",
  IN = "IN",
  IA = "IA",
  KS = "KS",
  KY = "KY",
  LA = "LA",
  ME = "ME",
  MD = "MD",
  MA = "MA",
  MI = "MI",
  MN = "MN",
  MS = "MS",
  MO = "MO",
  MT = "MT",
  NE = "NE",
  NV = "NV",
  NH = "NH",
  NJ = "NJ",
  NM = "NM",
  NY = "NY",
  NC = "NC",
  ND = "ND",
  OH = "OH",
  OK = "OK",
  OR = "OR",
  PA = "PA",
  PR = "PR",
  RI = "RI",
  SC = "SC",
  SD = "SD",
  TN = "TN",
  TX = "TX",
  UT = "UT",
  VT = "VT",
  VI = "VI",
  VA = "VA",
  WA = "WA",
  WV = "WV",
  WI = "WI",
  WY = "WY",
  MP = "MP",
  PW = "PW",
  FM = "FM",
  MH = "MH",
}

export enum NWSZoneType {
  Land = "land",
  Marine = "marine",
  Forecast = "forecast",
  Public = "public",
  Coastal = "coastal",
  Offshore = "offshore",
  Fire = "fire",
  County = "county",
}

/** Three-letter identifier for a NWS Regional HQ. */
export enum NWSRegionalHQId {
  ARH = "ARH",
  CRH = "CRH",
  ERH = "ERH",
  PRH = "PRH",
  SRH = "SRH",
  WRH = "WRH",
}

/** Three-letter identifier for NWS National HQ. */
export enum NWSNationalHQId {
  NWS = "NWS",
}

/** Three-letter identifier for a NWS office. */
export enum NWSForecastOfficeId {
  AKQ = "AKQ",
  ALY = "ALY",
  BGM = "BGM",
  BOX = "BOX",
  BTV = "BTV",
  BUF = "BUF",
  CAE = "CAE",
  CAR = "CAR",
  CHS = "CHS",
  CLE = "CLE",
  CTP = "CTP",
  GSP = "GSP",
  GYX = "GYX",
  ILM = "ILM",
  ILN = "ILN",
  LWX = "LWX",
  MHX = "MHX",
  OKX = "OKX",
  PBZ = "PBZ",
  PHI = "PHI",
  RAH = "RAH",
  RLX = "RLX",
  RNK = "RNK",
  ABQ = "ABQ",
  AMA = "AMA",
  BMX = "BMX",
  BRO = "BRO",
  CRP = "CRP",
  EPZ = "EPZ",
  EWX = "EWX",
  FFC = "FFC",
  FWD = "FWD",
  HGX = "HGX",
  HUN = "HUN",
  JAN = "JAN",
  JAX = "JAX",
  KEY = "KEY",
  LCH = "LCH",
  LIX = "LIX",
  LUB = "LUB",
  LZK = "LZK",
  MAF = "MAF",
  MEG = "MEG",
  MFL = "MFL",
  MLB = "MLB",
  MOB = "MOB",
  MRX = "MRX",
  OHX = "OHX",
  OUN = "OUN",
  SHV = "SHV",
  SJT = "SJT",
  SJU = "SJU",
  TAE = "TAE",
  TBW = "TBW",
  TSA = "TSA",
  ABR = "ABR",
  APX = "APX",
  ARX = "ARX",
  BIS = "BIS",
  BOU = "BOU",
  CYS = "CYS",
  DDC = "DDC",
  DLH = "DLH",
  DMX = "DMX",
  DTX = "DTX",
  DVN = "DVN",
  EAX = "EAX",
  FGF = "FGF",
  FSD = "FSD",
  GID = "GID",
  GJT = "GJT",
  GLD = "GLD",
  GRB = "GRB",
  GRR = "GRR",
  ICT = "ICT",
  ILX = "ILX",
  IND = "IND",
  IWX = "IWX",
  JKL = "JKL",
  LBF = "LBF",
  LMK = "LMK",
  LOT = "LOT",
  LSX = "LSX",
  MKX = "MKX",
  MPX = "MPX",
  MQT = "MQT",
  OAX = "OAX",
  PAH = "PAH",
  PUB = "PUB",
  RIW = "RIW",
  SGF = "SGF",
  TOP = "TOP",
  UNR = "UNR",
  BOI = "BOI",
  BYZ = "BYZ",
  EKA = "EKA",
  FGZ = "FGZ",
  GGW = "GGW",
  HNX = "HNX",
  LKN = "LKN",
  LOX = "LOX",
  MFR = "MFR",
  MSO = "MSO",
  MTR = "MTR",
  OTX = "OTX",
  PDT = "PDT",
  PIH = "PIH",
  PQR = "PQR",
  PSR = "PSR",
  REV = "REV",
  SEW = "SEW",
  SGX = "SGX",
  SLC = "SLC",
  STO = "STO",
  TFX = "TFX",
  TWC = "TWC",
  VEF = "VEF",
  AER = "AER",
  AFC = "AFC",
  AFG = "AFG",
  AJK = "AJK",
  ALU = "ALU",
  GUM = "GUM",
  HPA = "HPA",
  HFO = "HFO",
  PPG = "PPG",
  PQE = "PQE",
  PQW = "PQW",
  STU = "STU",
  NH1 = "NH1",
  NH2 = "NH2",
  ONA = "ONA",
  ONP = "ONP",
}

/** Three-letter identifier for a Center Weather Service Unit (CWSU). */
export enum NWSCenterWeatherServiceUnitId {
  ZAB = "ZAB",
  ZAN = "ZAN",
  ZAU = "ZAU",
  ZBW = "ZBW",
  ZDC = "ZDC",
  ZDV = "ZDV",
  ZFA = "ZFA",
  ZFW = "ZFW",
  ZHU = "ZHU",
  ZID = "ZID",
  ZJX = "ZJX",
  ZKC = "ZKC",
  ZLA = "ZLA",
  ZLC = "ZLC",
  ZMA = "ZMA",
  ZME = "ZME",
  ZMP = "ZMP",
  ZNY = "ZNY",
  ZOA = "ZOA",
  ZOB = "ZOB",
  ZSE = "ZSE",
  ZTL = "ZTL",
}

export enum MetarSkyCoverage {
  OVC = "OVC",
  BKN = "BKN",
  SCT = "SCT",
  FEW = "FEW",
  SKC = "SKC",
  CLR = "CLR",
  VV = "VV",
}

/**
 * Marine region code. These are groups of marine areas combined.
 * * AL: Alaska waters (PK)
 * * AT: Atlantic Ocean (AM, AN)
 * * GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)
 * * GM: Gulf of Mexico (GM)
 * * PA: Eastern Pacific Ocean and U.S. West Coast (PZ)
 * * PI: Central and Western Pacific (PH, PM, PS)
 */
export enum MarineRegionCode {
  AL = "AL",
  AT = "AT",
  GL = "GL",
  GM = "GM",
  PA = "PA",
  PI = "PI",
}

/**
 * Marine area code as defined in NWS Directive 10-302:
 * * AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean
 * * AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC
 * * GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL
 * * LC: Lake St. Clair
 * * LE: Lake Erie
 * * LH: Lake Huron
 * * LM: Lake Michigan
 * * LO: Lake Ontario
 * * LS: Lake Superior
 * * PH: Central Pacific Ocean including Hawaiian waters
 * * PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska
 * * PM: Western Pacific Ocean including Mariana Island waters
 * * PS: South Central Pacific Ocean including American Samoa waters
 * * PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border
 * * SL: St. Lawrence River above St. Regis
 */
export enum MarineAreaCode {
  AM = "AM",
  AN = "AN",
  GM = "GM",
  LC = "LC",
  LE = "LE",
  LH = "LH",
  LM = "LM",
  LO = "LO",
  LS = "LS",
  PH = "PH",
  PK = "PK",
  PM = "PM",
  PS = "PS",
  PZ = "PZ",
  SL = "SL",
}

/**
 * Land region code. These correspond to the six NWS regional headquarters:
 * * AR: Alaska Region
 * * CR: Central Region
 * * ER: Eastern Region
 * * PR: Pacific Region
 * * SR: Southern Region
 * * WR: Western Region
 */
export enum LandRegionCode {
  AR = "AR",
  CR = "CR",
  ER = "ER",
  PR = "PR",
  SR = "SR",
  WR = "WR",
}

/**
 * Denotes the units used in the textual portions of the forecast.
 * @default "us"
 */
export enum GridpointForecastUnits {
  Us = "us",
  Si = "si",
}

export enum AlertUrgency {
  Immediate = "Immediate",
  Expected = "Expected",
  Future = "Future",
  Past = "Past",
  Unknown = "Unknown",
}

export enum AlertStatus {
  Actual = "Actual",
  Exercise = "Exercise",
  System = "System",
  Test = "Test",
  Draft = "Draft",
}

export enum AlertSeverity {
  Extreme = "Extreme",
  Severe = "Severe",
  Moderate = "Moderate",
  Minor = "Minor",
  Unknown = "Unknown",
}

export enum AlertMessageType {
  Alert = "Alert",
  Update = "Update",
  Cancel = "Cancel",
  Ack = "Ack",
  Error = "Error",
}

export enum AlertCertainty {
  Observed = "Observed",
  Likely = "Likely",
  Possible = "Possible",
  Unlikely = "Unlikely",
  Unknown = "Unknown",
}

/**
 * An object representing a public alert message.
 * Unless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.
 * http://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation
 */
export interface Alert {
  /** The identifier of the alert message. */
  id?: AlertId;
  /** A textual description of the area affected by the alert. */
  areaDesc?: string;
  /** Lists of codes for NWS public zones and counties affected by the alert. */
  geocode?: {
    /** A list of NWS public zone or county identifiers. */
    UGC?: NWSZoneID[];
    /** A list of SAME (Specific Area Message Encoding) codes for affected counties. */
    SAME?: string[];
  };
  /** An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification. */
  affectedZones?: string[];
  /** A list of prior alerts that this alert updates or replaces. */
  references?: {
    /**
     * An API link to the prior alert.
     * @format uri
     */
    "@id"?: string;
    /** The identifier of the alert message. */
    identifier?: AlertId;
    /** The sender of the prior alert. */
    sender?: string;
    /**
     * The time the prior alert was sent.
     * @format date-time
     */
    sent?: string;
  }[];
  /**
   * The time of the origination of the alert message.
   * @format date-time
   */
  sent?: string;
  /**
   * The effective time of the information of the alert message.
   * @format date-time
   */
  effective?: string;
  /**
   * The expected time of the beginning of the subject event of the alert message.
   * @format date-time
   */
  onset?: string | null;
  /**
   * The expiry time of the information of the alert message.
   * @format date-time
   */
  expires?: string;
  /**
   * The expected end time of the subject event of the alert message.
   * @format date-time
   */
  ends?: string | null;
  status?: AlertStatus;
  messageType?: AlertMessageType;
  /** The code denoting the category of the subject event of the alert message. */
  category?:
    | "Met"
    | "Geo"
    | "Safety"
    | "Security"
    | "Rescue"
    | "Fire"
    | "Health"
    | "Env"
    | "Transport"
    | "Infra"
    | "CBRNE"
    | "Other";
  severity?: AlertSeverity;
  certainty?: AlertCertainty;
  urgency?: AlertUrgency;
  /** The text denoting the type of the subject event of the alert message. */
  event?: string;
  /** Email address of the NWS webmaster. */
  sender?: string;
  /** The text naming the originator of the alert message. */
  senderName?: string;
  /** The text headline of the alert message. */
  headline?: string | null;
  /** The text describing the subject event of the alert message. */
  description?: string;
  /** The text describing the recommended action to be taken by recipients of the alert message. */
  instruction?: string | null;
  /** The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test". */
  note?: string | null;
  /**
   * The code denoting the type of action recommended for the target audience.
   * This corresponds to responseType in the CAP specification.
   */
  response?:
    | "Shelter"
    | "Evacuate"
    | "Prepare"
    | "Execute"
    | "Avoid"
    | "Monitor"
    | "Assess"
    | "AllClear"
    | "None";
  /**
   * System-specific additional parameters associated with the alert message.
   * The keys in this object correspond to parameter definitions in the NWS CAP specification.
   */
  parameters?: Record<string, any[]>;
  /** The code denoting the intended distribution of the alert message. */
  scope?: "Public" | "Restricted" | "Private";
  /** The code denoting the special handling of the alert message. */
  code?: string;
  /** The code denoting the language of the info sub-element of the alert message. */
  language?: string;
  /** The identifier of the hyperlink associating additional information within the alert message. */
  web?: string;
  /** System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification. */
  eventCode?: Record<string, any[]>;
}

export interface ActiveAlertCollection {
  /** A title describing the alert collection */
  title?: string;
  /**
   * The last time a change occurred to this collection
   * @format date-time
   */
  updated?: string;
}

export interface AlertCollection {
  /** A title describing the alert collection */
  title?: string;
  /**
   * The last time a change occurred to this collection
   * @format date-time
   */
  updated?: string;
  /** Links for retrieving more data from paged data sets */
  pagination?: PaginationInfo;
}

export type ActiveAlertCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: {
    /**
     * An object representing a public alert message.
     * Unless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.
     * http://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation
     */
    properties?: Alert;
  }[];
} & ActiveAlertCollection;

export type AlertCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: {
    /**
     * An object representing a public alert message.
     * Unless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.
     * http://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation
     */
    properties?: Alert;
  }[];
} & AlertCollection;

export type ActiveAlertCollectionJsonLd = ActiveAlertCollection & {
  "@context"?: JsonLdContext;
  "@graph"?: Alert[];
};

export type AlertCollectionJsonLd = AlertCollection & {
  "@context"?: JsonLdContext;
  "@graph"?: Alert[];
};

export type AlertCap = object;

export type AlertGeoJson = GeoJsonFeature & {
  /**
   * An object representing a public alert message.
   * Unless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.
   * http://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation
   */
  properties?: Alert;
};

export interface AlertJsonLd {
  "@graph"?: Alert[];
}

/** The identifier of the alert message. */
export type AlertId = string;

/** An alert entry in an Atom feed */
export interface AlertAtomEntry {
  id?: string;
  updated?: string;
  published?: string;
  author?: {
    name?: string;
  };
  summary?: string;
  event?: string;
  sent?: string;
  effective?: string;
  expires?: string;
  status?: string;
  msgType?: string;
  category?: string;
  urgency?: string;
  severity?: string;
  certainty?: string;
  areaDesc?: string;
  polygon?: string;
  geocode?: AlertXMLParameter[];
  parameter?: AlertXMLParameter[];
}

export interface AlertXMLParameter {
  valueName?: string;
  value?: string;
}

/** An alert feed in Atom format */
export interface AlertAtomFeed {
  id?: string;
  generator?: string;
  updated?: string;
  author?: {
    name?: string;
  };
  title?: string;
  entry?: AlertAtomEntry[];
}

/** State/territory codes and marine area codes */
export type AreaCode = StateTerritoryCode | MarineAreaCode;

/** An object representing sunrise, sunset, and twilight information for a location. */
export interface AstronomicalData {
  /**
   * The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.
   * @format date-time
   */
  sunrise?: string | null;
  /**
   * The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.
   * @format date-time
   */
  sunset?: string | null;
  /**
   * The timestamp when the sun reaches its zenith.
   * @format date-time
   */
  transit?: string | null;
  /**
   * The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.
   * @format date-time
   */
  civilTwilightBegin?: string | null;
  /**
   * The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.
   * @format date-time
   */
  civilTwilightEnd?: string | null;
  /**
   * The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.
   * @format date-time
   */
  nauticalTwilightBegin?: string | null;
  /**
   * The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.
   * @format date-time
   */
  nauticalTwilightEnd?: string | null;
  /**
   * The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.
   * @format date-time
   */
  astronomicalTwilightBegin?: string | null;
  /**
   * The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.
   * @format date-time
   */
  astronomicalTwilightEnd?: string | null;
}

/**
 * ATSU Identifier
 * @pattern ^[A-Z]{3,4}$
 */
export type ATSUIdentifier = string;

/** @format binary */
export type BinaryFile = File;

export type CenterWeatherAdvisoryCollectionGeoJson =
  GeoJsonFeatureCollection & {
    features?: {
      properties?: CenterWeatherAdvisory;
    }[];
  };

export type CenterWeatherAdvisoryGeoJson = GeoJsonFeature & {
  properties?: CenterWeatherAdvisory;
};

export interface CenterWeatherAdvisory {
  id?: string;
  /** @format date-time */
  issueTime?: string;
  /** Three-letter identifier for a Center Weather Service Unit (CWSU). */
  cwsu?: NWSCenterWeatherServiceUnitId;
  /** @min 101 */
  sequence?: number;
  /** @format date-time */
  start?: string;
  /** @format date-time */
  end?: string;
  observedProperty?: string;
  text?: string;
}

export type CenterWeatherServiceUnitJsonLd = Office;

/**
 * Date (in YYYY-MM-DD format).
 * @format date
 */
export type Date = string;

/**
 * A geometry represented in Well-Known Text (WKT) format.
 * @format wkt
 */
export type GeometryString = string | null;

/**
 * A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.
 * @minItems 4
 */
export type GeoJsonBoundingBox = number[];

/**
 * A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.
 * @minItems 2
 */
export type GeoJsonCoordinate = number[];

/** A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonGeometry =
  | {
      type: "Point";
      /** A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      coordinates: GeoJsonCoordinate;
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | {
      type: "LineString";
      /** A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      coordinates: GeoJsonLineString;
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | {
      type: "Polygon";
      /** A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      coordinates: GeoJsonPolygon;
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | {
      type: "MultiPoint";
      coordinates: GeoJsonCoordinate[];
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | {
      type: "MultiLineString";
      coordinates: GeoJsonLineString[];
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | {
      type: "MultiPolygon";
      coordinates: GeoJsonPolygon[];
      /** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
      bbox?: GeoJsonBoundingBox;
    }
  | null;

/** A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export interface GeoJsonFeature {
  "@context"?: JsonLdContext;
  /** @format uri */
  id?: string;
  type: "Feature";
  /** A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
  geometry: GeoJsonGeometry;
  properties: object;
}

/** A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export interface GeoJsonFeatureCollection {
  "@context"?: JsonLdContext;
  type: "FeatureCollection";
  features: GeoJsonFeature[];
}

/**
 * A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.
 * @minItems 2
 */
export type GeoJsonLineString = GeoJsonCoordinate[];

/** A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonPolygon = GeoJsonCoordinate[][];

/**
 * Raw forecast data for a 2.5km grid square.
 * This is a list of all potential data layers that may appear. Some layers may not be present in all areas.
 * * temperature
 * * dewpoint
 * * maxTemperature
 * * minTemperature
 * * relativeHumidity
 * * apparentTemperature
 * * heatIndex
 * * windChill
 * * wetBulbGlobeTemperature
 * * skyCover
 * * windDirection
 * * windSpeed
 * * windGust
 * * weather
 * * hazards: Watch and advisory products in effect
 * * heatRisk
 * * probabilityOfPrecipitation
 * * quantitativePrecipitation
 * * iceAccumulation
 * * snowfallAmount
 * * snowLevel
 * * ceilingHeight
 * * visibility
 * * transportWindSpeed
 * * transportWindDirection
 * * mixingHeight
 * * hainesIndex
 * * lightningActivityLevel
 * * twentyFootWindSpeed
 * * twentyFootWindDirection
 * * waveHeight
 * * wavePeriod
 * * waveDirection
 * * primarySwellHeight
 * * primarySwellDirection
 * * secondarySwellHeight
 * * secondarySwellDirection
 * * wavePeriod2
 * * windWaveHeight
 * * dispersionIndex
 * * pressure: Barometric pressure
 * * probabilityOfTropicalStormWinds
 * * probabilityOfHurricaneWinds
 * * potentialOf15mphWinds
 * * potentialOf25mphWinds
 * * potentialOf35mphWinds
 * * potentialOf45mphWinds
 * * potentialOf20mphWindGusts
 * * potentialOf30mphWindGusts
 * * potentialOf40mphWindGusts
 * * potentialOf50mphWindGusts
 * * potentialOf60mphWindGusts
 * * grasslandFireDangerIndex
 * * probabilityOfThunder
 * * davisStabilityIndex
 * * atmosphericDispersionIndex
 * * lowVisibilityOccurrenceRiskIndex
 * * stability
 * * redFlagThreatIndex
 */
export interface Gridpoint {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** @format uri */
  "@id"?: string;
  "@type"?: "wx:Gridpoint";
  /** @format date-time */
  updateTime?: string;
  /**
   * A time interval in ISO 8601 format. This can be one of:
   *
   *     1. Start and end time
   *     2. Start time and duration
   *     3. Duration and end time
   * The string "NOW" can also be used in place of a start/end time.
   */
  validTimes?: ISO8601Interval;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  elevation?: QuantitativeValue;
  /** @format uri */
  forecastOffice?: string;
  gridId?: string;
  /** @min 0 */
  gridX?: number;
  /** @min 0 */
  gridY?: number;
  weather?: {
    values: {
      /**
       * A time interval in ISO 8601 format. This can be one of:
       *
       *     1. Start and end time
       *     2. Start time and duration
       *     3. Duration and end time
       * The string "NOW" can also be used in place of a start/end time.
       */
      validTime: ISO8601Interval;
      value: {
        coverage:
          | "areas"
          | "brief"
          | "chance"
          | "definite"
          | "few"
          | "frequent"
          | "intermittent"
          | "isolated"
          | "likely"
          | "numerous"
          | "occasional"
          | "patchy"
          | "periods"
          | "scattered"
          | "slight_chance"
          | "widespread";
        weather:
          | "blowing_dust"
          | "blowing_sand"
          | "blowing_snow"
          | "drizzle"
          | "fog"
          | "freezing_fog"
          | "freezing_drizzle"
          | "freezing_rain"
          | "freezing_spray"
          | "frost"
          | "hail"
          | "haze"
          | "ice_crystals"
          | "ice_fog"
          | "rain"
          | "rain_showers"
          | "sleet"
          | "smoke"
          | "snow"
          | "snow_showers"
          | "thunderstorms"
          | "volcanic_ash"
          | "water_spouts";
        intensity: "very_light" | "light" | "moderate" | "heavy";
        /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
        visibility: QuantitativeValue;
        attributes: (
          | "damaging_wind"
          | "dry_thunderstorms"
          | "flooding"
          | "gusty_wind"
          | "heavy_rain"
          | "large_hail"
          | "small_hail"
          | "tornadoes"
        )[];
      }[];
    }[];
  };
  hazards?: {
    values: {
      /**
       * A time interval in ISO 8601 format. This can be one of:
       *
       *     1. Start and end time
       *     2. Start time and duration
       *     3. Duration and end time
       * The string "NOW" can also be used in place of a start/end time.
       */
      validTime: ISO8601Interval;
      value: {
        /**
         * Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.
         * @pattern ^\w{2}$
         */
        phenomenon: string;
        /**
         * Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.
         * This will most frequently be "A" for a watch or "Y" for an advisory.
         * @pattern ^\w$
         */
        significance: string;
        /** Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product. */
        event_number: number | null;
      }[];
    }[];
  };
  [key: string]: any;
}

/** A gridpoint layer consisting of quantitative values (numeric values with associated units of measure). */
export interface GridpointQuantitativeValueLayer {
  /**
   * A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".
   * Units with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.
   * Units with the namespace "nwsUnit" are currently custom and do not align to any standard.
   * Units with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).
   * Namespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.
   */
  uom?: UnitOfMeasure;
  values: {
    /**
     * A time interval in ISO 8601 format. This can be one of:
     *
     *     1. Start and end time
     *     2. Start time and duration
     *     3. Duration and end time
     * The string "NOW" can also be used in place of a start/end time.
     */
    validTime: ISO8601Interval;
    value: number | null;
  }[];
}

export type GridpointGeoJson = GeoJsonFeature & {
  /**
   * Raw forecast data for a 2.5km grid square.
   * This is a list of all potential data layers that may appear. Some layers may not be present in all areas.
   * * temperature
   * * dewpoint
   * * maxTemperature
   * * minTemperature
   * * relativeHumidity
   * * apparentTemperature
   * * heatIndex
   * * windChill
   * * wetBulbGlobeTemperature
   * * skyCover
   * * windDirection
   * * windSpeed
   * * windGust
   * * weather
   * * hazards: Watch and advisory products in effect
   * * heatRisk
   * * probabilityOfPrecipitation
   * * quantitativePrecipitation
   * * iceAccumulation
   * * snowfallAmount
   * * snowLevel
   * * ceilingHeight
   * * visibility
   * * transportWindSpeed
   * * transportWindDirection
   * * mixingHeight
   * * hainesIndex
   * * lightningActivityLevel
   * * twentyFootWindSpeed
   * * twentyFootWindDirection
   * * waveHeight
   * * wavePeriod
   * * waveDirection
   * * primarySwellHeight
   * * primarySwellDirection
   * * secondarySwellHeight
   * * secondarySwellDirection
   * * wavePeriod2
   * * windWaveHeight
   * * dispersionIndex
   * * pressure: Barometric pressure
   * * probabilityOfTropicalStormWinds
   * * probabilityOfHurricaneWinds
   * * potentialOf15mphWinds
   * * potentialOf25mphWinds
   * * potentialOf35mphWinds
   * * potentialOf45mphWinds
   * * potentialOf20mphWindGusts
   * * potentialOf30mphWindGusts
   * * potentialOf40mphWindGusts
   * * potentialOf50mphWindGusts
   * * potentialOf60mphWindGusts
   * * grasslandFireDangerIndex
   * * probabilityOfThunder
   * * davisStabilityIndex
   * * atmosphericDispersionIndex
   * * lowVisibilityOccurrenceRiskIndex
   * * stability
   * * redFlagThreatIndex
   */
  properties?: Gridpoint;
};

export type GridpointJsonLd = Gridpoint;

/** A multi-day forecast for a 2.5km grid square. */
export interface Gridpoint12HForecast {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** Denotes the units used in the textual portions of the forecast. */
  units?: GridpointForecastUnits;
  /** The internal generator class used to create the forecast text (used for NWS debugging). */
  forecastGenerator?: string;
  /**
   * The time this forecast data was generated.
   * @format date-time
   */
  generatedAt?: string;
  /**
   * The last update time of the data this forecast was generated from.
   * @format date-time
   */
  updateTime?: string;
  /**
   * A time interval in ISO 8601 format. This can be one of:
   *
   *     1. Start and end time
   *     2. Start time and duration
   *     3. Duration and end time
   * The string "NOW" can also be used in place of a start/end time.
   */
  validTimes?: ISO8601Interval;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  elevation?: QuantitativeValue;
  /** An array of forecast periods. */
  periods?: Gridpoint12HForecastPeriod[];
}

/** An hourly forecast for a 2.5km grid square. */
export interface GridpointHourlyForecast {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** Denotes the units used in the textual portions of the forecast. */
  units?: GridpointForecastUnits;
  /** The internal generator class used to create the forecast text (used for NWS debugging). */
  forecastGenerator?: string;
  /**
   * The time this forecast data was generated.
   * @format date-time
   */
  generatedAt?: string;
  /**
   * The last update time of the data this forecast was generated from.
   * @format date-time
   */
  updateTime?: string;
  /**
   * A time interval in ISO 8601 format. This can be one of:
   *
   *     1. Start and end time
   *     2. Start time and duration
   *     3. Duration and end time
   * The string "NOW" can also be used in place of a start/end time.
   */
  validTimes?: ISO8601Interval;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  elevation?: QuantitativeValue;
  /** An array of forecast periods. */
  periods?: GridpointHourlyForecastPeriod[];
}

/** An object containing forecast information for a specific time period (generally 12-hour or 1-hour). */
export interface GridpointHourlyForecastPeriod {
  /**
   * Sequential period number.
   * @min 1
   */
  number?: number;
  /** A textual identifier for the period. This value will not be present for hourly forecasts. */
  name?: string;
  /**
   * The starting time that this forecast period is valid for.
   * @format date-time
   */
  startTime?: string;
  /**
   * The ending time that this forecast period is valid for.
   * @format date-time
   */
  endTime?: string;
  /** Indicates whether this period is daytime or nighttime. */
  isDaytime?: boolean;
  /**
   * High/low temperature for the period, depending on whether the period is day or night.
   * This property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.
   */
  temperature?: QuantitativeValue | number;
  /**
   * The unit of the temperature value (Fahrenheit or Celsius).
   * This property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.
   * @deprecated
   */
  temperatureUnit?: "F" | "C";
  /** If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day) */
  temperatureTrend?: "rising" | "falling";
  /** Probability of precipitation for the period. */
  probabilityOfPrecipitation?: QuantitativeValue;
  /** Dewpoint. Only provided in hourly forecasts. */
  dewpoint?: QuantitativeValue;
  /** Relative humidity. Only provided in hourly forecasts. */
  relativeHumidity?: QuantitativeValue;
  /**
   * Wind speed for the period.
   * This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.
   */
  windSpeed?: QuantitativeValue | string;
  /**
   * Peak wind gust for the period.
   * This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.
   */
  windGust?: QuantitativeValue | string | null;
  /** The prevailing direction of the wind for the period, using a 16-point compass. */
  windDirection?:
    | "N"
    | "NNE"
    | "NE"
    | "ENE"
    | "E"
    | "ESE"
    | "SE"
    | "SSE"
    | "S"
    | "SSW"
    | "SW"
    | "WSW"
    | "W"
    | "WNW"
    | "NW"
    | "NNW";
  /**
   * A link to an icon representing the forecast summary.
   * @deprecated
   * @format uri
   */
  icon?: string;
  /** A brief textual forecast summary for the period. */
  shortForecast?: string;
  /** A detailed textual forecast for the period. */
  detailedForecast?: string;
}

/** An object containing forecast information for a specific time period (generally 12-hour or 1-hour). */
export interface Gridpoint12HForecastPeriod {
  /**
   * Sequential period number.
   * @min 1
   */
  number?: number;
  /** A textual identifier for the period. This value will not be present for hourly forecasts. */
  name?: string;
  /**
   * The starting time that this forecast period is valid for.
   * @format date-time
   */
  startTime?: string;
  /**
   * The ending time that this forecast period is valid for.
   * @format date-time
   */
  endTime?: string;
  /** Indicates whether this period is daytime or nighttime. */
  isDaytime?: boolean;
  /**
   * High/low temperature for the period, depending on whether the period is day or night.
   * This property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.
   */
  temperature?: QuantitativeValue | number;
  /**
   * The unit of the temperature value (Fahrenheit or Celsius).
   * This property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.
   * @deprecated
   */
  temperatureUnit?: "F" | "C";
  /** If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day) */
  temperatureTrend?: "rising" | "falling";
  /** Probability of precipitation for the period. */
  probabilityOfPrecipitation?: QuantitativeValue;
  /**
   * Wind speed for the period.
   * This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.
   */
  windSpeed?: QuantitativeValue | string;
  /**
   * Peak wind gust for the period.
   * This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.
   */
  windGust?: QuantitativeValue | string | null;
  /** The prevailing direction of the wind for the period, using a 16-point compass. */
  windDirection?:
    | "N"
    | "NNE"
    | "NE"
    | "ENE"
    | "E"
    | "ESE"
    | "SE"
    | "SSE"
    | "S"
    | "SSW"
    | "SW"
    | "WSW"
    | "W"
    | "WNW"
    | "NW"
    | "NNW";
  /**
   * A link to an icon representing the forecast summary.
   * @deprecated
   * @format uri
   */
  icon?: string;
  /** A brief textual forecast summary for the period. */
  shortForecast?: string;
  /** A detailed textual forecast for the period. */
  detailedForecast?: string;
}

export type Gridpoint12HForecastGeoJson = GeoJsonFeature & {
  /** A multi-day forecast for a 2.5km grid square. */
  properties?: Gridpoint12HForecast;
};

export type GridpointHourlyForecastGeoJson = GeoJsonFeature & {
  /** An hourly forecast for a 2.5km grid square. */
  properties?: GridpointHourlyForecast;
};

export type Gridpoint12HForecastJsonLd = Gridpoint12HForecast & {
  "@context": JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry: GeometryString;
};

export type GridpointHourlyForecastJsonLd = GridpointHourlyForecast & {
  "@context": JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry: GeometryString;
};

/**
 * A time duration in ISO 8601 format.
 * @pattern ^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$
 */
export type ISO8601Duration = string;

/**
 * A time interval in ISO 8601 format. This can be one of:
 *
 *     1. Start and end time
 *     2. Start time and duration
 *     3. Duration and end time
 * The string "NOW" can also be used in place of a start/end time.
 */
export type ISO8601Interval = string;

export type JsonLdContext = any[] | object;

/** An object representing a decoded METAR phenomenon string. */
export interface MetarPhenomenon {
  intensity: "light" | "heavy";
  modifier:
    | "patches"
    | "blowing"
    | "low_drifting"
    | "freezing"
    | "shallow"
    | "partial"
    | "showers";
  weather:
    | "fog_mist"
    | "dust_storm"
    | "dust"
    | "drizzle"
    | "funnel_cloud"
    | "fog"
    | "smoke"
    | "hail"
    | "snow_pellets"
    | "haze"
    | "ice_crystals"
    | "ice_pellets"
    | "dust_whirls"
    | "spray"
    | "rain"
    | "sand"
    | "snow_grains"
    | "snow"
    | "squalls"
    | "sand_storm"
    | "thunderstorms"
    | "unknown"
    | "volcanic_ash";
  rawString: string;
  inVicinity?: boolean;
}

/** Metadata for an NWS Connect document. */
export interface NWSConnectDocumentMetadata {
  /** @format uuid */
  id?: string;
  /**
   * The time when the document becomes active. ISO8601 datetime.
   * @format date-time
   */
  startTime?: string;
  /**
   * The time when the document becomes inactive. ISO8601 datetime.
   * @format date-time
   */
  endTime?: string;
  /**
   * When the document was last updated. ISO8601 datetime.
   * @format date-time
   */
  updateTime?: string;
  /**
   * A short title.
   * @maxLength 50
   */
  title?: string;
  /** A longer description and/or caption. */
  description?: string;
  /** An indicator that a weather story should be emphasized. */
  priority?: boolean;
  /**
   * The URL of the media content for the weather story.
   * @format uri
   */
  download?: string;
}

export type NWSOfficeId =
  | NWSForecastOfficeId
  | NWSRegionalHQId
  | NWSNationalHQId;

/**
 * UGC identifier for a NWS forecast zone or county.
 * The first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).
 * The third letter will be Z for public/fire zone or C for county.
 * @pattern ^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$
 */
export type NWSZoneID = string;

export interface Observation {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** @format uri */
  "@id"?: string;
  "@type"?: "wx:ObservationStation";
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  elevation?: QuantitativeValue;
  /** @format uri */
  station?: string;
  stationId?: string;
  stationName?: string;
  /** @format date-time */
  timestamp?: string;
  rawMessage?: string;
  textDescription?: string;
  /**
   * @deprecated
   * @format uri
   */
  icon?: string | null;
  presentWeather?: MetarPhenomenon[];
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  temperature?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  dewpoint?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  windDirection?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  windSpeed?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  windGust?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  barometricPressure?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  seaLevelPressure?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  visibility?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  maxTemperatureLast24Hours?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  minTemperatureLast24Hours?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  precipitationLastHour?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  precipitationLast3Hours?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  precipitationLast6Hours?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  relativeHumidity?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  windChill?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  heatIndex?: QuantitativeValue;
  cloudLayers?:
    | {
        /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
        base: QuantitativeValue;
        amount: MetarSkyCoverage;
      }[]
    | null;
}

export type ObservationGeoJson = GeoJsonFeature & {
  properties?: Observation;
};

export type ObservationJsonLd = Observation;

export type ObservationCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: {
    properties?: Observation;
  }[];
  /** Links for retrieving more data from paged data sets */
  pagination?: PaginationInfo;
};

export interface ObservationCollectionJsonLd {
  "@context"?: JsonLdContext;
  "@graph"?: Observation[];
  /** Links for retrieving more data from paged data sets */
  pagination?: PaginationInfo;
}

export interface ObservationStation {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** @format uri */
  "@id"?: string;
  "@type"?: "wx:ObservationStation";
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  elevation?: QuantitativeValue;
  stationIdentifier?: string;
  name?: string;
  /** @format iana-time-zone-identifier */
  timeZone?: string;
  /**
   * A list of data providers from the MADIS system https://madis.ncep.noaa.gov/ for this station.
   * Some data providers have sub-providers. In these cases, there will be two entries in this array: one with only the main provider, and one of the form "mainProvider:subProvider".
   */
  dataProviders?: string[];
  /**
   * Deprecated; see the "dataProviders" property.
   * @deprecated
   */
  provider?: string;
  /**
   * Deprecated; see the "dataProviders" property.
   * @deprecated
   */
  subProvider?: string;
  /**
   * A link to the NWS public forecast zone containing this station.
   * @format uri
   */
  forecast?: string;
  /**
   * A link to the NWS county zone containing this station.
   * @format uri
   */
  county?: string;
  /**
   * A link to the NWS fire weather forecast zone containing this station.
   * @format uri
   */
  fireWeatherZone?: string;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  distance?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  bearing?: QuantitativeValue;
}

export type ObservationStationGeoJson = GeoJsonFeature & {
  properties?: ObservationStation;
};

export type ObservationStationJsonLd = ObservationStation & {
  "@context": JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry: GeometryString;
};

export type ObservationStationCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: {
    properties?: ObservationStation;
  }[];
  observationStations?: string[];
  /** Links for retrieving more data from paged data sets */
  pagination?: PaginationInfo;
};

export interface ObservationStationCollectionJsonLd {
  "@context"?: JsonLdContext;
  "@graph"?: ObservationStation[];
  observationStations?: string[];
  /** Links for retrieving more data from paged data sets */
  pagination?: PaginationInfo;
}

export interface Office {
  "@context"?: JsonLdContext;
  "@type"?: "GovernmentOrganization";
  /** @format uri */
  "@id"?: string;
  id?: string;
  name?: string;
  address?: {
    "@type"?: "PostalAddress";
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
  };
  telephone?: string;
  faxNumber?: string;
  email?: string;
  /** @format uri */
  sameAs?: string;
  nwsRegion?: string;
  /** @format uri */
  parentOrganization?: string;
  responsibleCounties?: string[];
  responsibleForecastZones?: string[];
  responsibleFireZones?: string[];
  approvedObservationStations?: string[];
}

export type OfficeBriefing = NWSConnectDocumentMetadata;

export interface OfficeHeadline {
  "@context"?: JsonLdContext;
  /** @format uri */
  "@id"?: string;
  id?: string;
  /** @format uri */
  office?: string;
  important?: boolean;
  /** @format date-time */
  issuanceTime?: string;
  /** @format uri */
  link?: string;
  name?: string;
  title?: string;
  summary?: string | null;
  content?: string;
}

export interface OfficeHeadlineCollection {
  "@context": JsonLdContext;
  "@graph": OfficeHeadline[];
}

export type OfficeWeatherStory = UtilRequiredKeys<
  NWSConnectDocumentMetadata,
  | "startTime"
  | "endTime"
  | "updateTime"
  | "title"
  | "description"
  | "priority"
  | "download"
> & {
  /** Alternative text description of the content of the image for assistive technology. */
  altText: string;
  /**
   * The order in which a weather story should be displayed. Unique for each object.
   * @min 1
   * @max 7
   */
  order: number;
};

export type OfficeWeatherStoryCollection = OfficeWeatherStory[];

/** Links for retrieving more data from paged data sets */
export interface PaginationInfo {
  /**
   * A link to the next page of records
   * @format uri
   */
  next: string;
}

export interface Point {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** @format uri */
  "@id"?: string;
  "@type"?: "wx:Point";
  /** Three-letter identifier for a NWS office. */
  cwa?: NWSForecastOfficeId;
  /** Whether the specific point is on land or marine */
  type?: "land" | "marine";
  /** @format uri */
  forecastOffice?: string;
  /** Three-letter identifier for a NWS office. */
  gridId?: NWSForecastOfficeId;
  /** @min 0 */
  gridX?: number;
  /** @min 0 */
  gridY?: number;
  /** @format uri */
  forecast?: string;
  /** @format uri */
  forecastHourly?: string;
  /** @format uri */
  forecastGridData?: string;
  /** @format uri */
  observationStations?: string;
  relativeLocation?: RelativeLocationGeoJson | RelativeLocationJsonLd;
  /** @format uri */
  forecastZone?: string;
  /** @format uri */
  county?: string;
  /** @format uri */
  fireWeatherZone?: string;
  timeZone?: string;
  radarStation?: string;
  /** An object representing sunrise, sunset, and twilight information for a location. */
  astronomicalData?: AstronomicalData;
  /** NOAA Weather Radio metadata for this point */
  nwr?: {
    /** Transmitter callsign */
    transmitter?: string | null;
    /** The SAME code of this point's county */
    sameCode?: string;
    /**
     * A link to the area NWR broadcast from this transmitter
     * @format uri
     */
    areaBroadcast?: string | null;
    /**
     * A link to the local NWR broadcast for this point
     * @format uri
     */
    pointBroadcast?: string | null;
  };
}

export type PointGeoJson = GeoJsonFeature & {
  properties?: Point;
};

export type PointJsonLd = Point & {
  "@context": JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry: GeometryString;
};

/** @pattern ^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$ */
export type PointString = string;

/** Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs). */
export interface ProblemDetail {
  /**
   * A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.
   * @format uri
   * @default "about:blank"
   */
  type: string;
  /** A short, human-readable summary of the problem type. */
  title: string;
  /**
   * The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.
   * @min 100
   * @max 999
   */
  status: number;
  /** A human-readable explanation specific to this occurrence of the problem. */
  detail: string;
  /**
   * A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.
   * @format uri
   */
  instance: string;
  /** A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue. */
  correlationId: string;
  [key: string]: any;
}

/** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
export interface QuantitativeValue {
  /** A measured value */
  value?: number | null;
  /** The maximum value of a range of measured values */
  maxValue?: number;
  /** The minimum value of a range of measured values */
  minValue?: number;
  /**
   * A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".
   * Units with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.
   * Units with the namespace "nwsUnit" are currently custom and do not align to any standard.
   * Units with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).
   * Namespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.
   */
  unitCode?: UnitOfMeasure;
  /** For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml */
  qualityControl?: "Z" | "C" | "S" | "V" | "X" | "Q" | "G" | "B" | "T";
}

export type RegionCode = LandRegionCode | MarineRegionCode;

export interface RelativeLocation {
  city?: string;
  state?: string;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  distance?: QuantitativeValue;
  /** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
  bearing?: QuantitativeValue;
}

export type RelativeLocationGeoJson = GeoJsonFeature & {
  properties?: RelativeLocation;
};

export type RelativeLocationJsonLd = RelativeLocation & {
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry: GeometryString;
};

export interface Sigmet {
  /** @format uri */
  id?: string;
  /** @format date-time */
  issueTime?: string;
  fir?: string | null;
  /** ATSU Identifier */
  atsu?: ATSUIdentifier;
  sequence?: string | null;
  /** @format uri */
  phenomenon?: string | null;
  /** @format date-time */
  start?: string;
  /** @format date-time */
  end?: string;
}

export type SigmetCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: SigmetGeoJson[];
};

export type SigmetGeoJson = GeoJsonFeature & {
  properties?: Sigmet;
};

export type SigmetSequenceNumber = string;

export interface TextProduct {
  "@context"?: JsonLdContext;
  /** @format uri */
  "@id"?: string;
  id?: string;
  wmoCollectiveId?: string;
  issuingOffice?: string;
  /** @format date-time */
  issuanceTime?: string;
  productCode?: string;
  productName?: string;
  productText?: string;
}

export interface TextProductCollection {
  "@context"?: JsonLdContext;
  "@graph"?: TextProduct[];
}

export interface TextProductTypeCollection {
  "@context"?: JsonLdContext;
  "@graph"?: {
    productCode: string;
    productName: string;
  }[];
}

export interface TextProductLocationCollection {
  "@context"?: JsonLdContext;
  locations?: Record<string, string | null>;
}

/**
 * A time (in HHMM format). This is always specified in UTC (Zulu) time.
 * @pattern ^([01][0-9]|2[0-3])[0-5][0-9]$
 */
export type Time = string;

/**
 * A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".
 * Units with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.
 * Units with the namespace "nwsUnit" are currently custom and do not align to any standard.
 * Units with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).
 * Namespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.
 * @pattern ^((wmo|uc|wmoUnit|nwsUnit):)?.*$
 */
export type UnitOfMeasure = string;

export interface Zone {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /** @format uri */
  "@id"?: string;
  "@type"?: "wx:Zone";
  /**
   * UGC identifier for a NWS forecast zone or county.
   * The first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).
   * The third letter will be Z for public/fire zone or C for county.
   */
  id?: NWSZoneID;
  type?: NWSZoneType;
  name?: string;
  /** @format date-time */
  effectiveDate?: string;
  /** @format date-time */
  expirationDate?: string;
  state?: StateTerritoryCode | "" | null;
  /** @format uri */
  forecastOffice?: string;
  gridIdentifier?: string;
  awipsLocationIdentifier?: string;
  /** @deprecated */
  cwa?: NWSForecastOfficeId[];
  /** @deprecated */
  forecastOffices?: string[];
  timeZone?: string[];
  observationStations?: string[];
  radarStation?: string | null;
}

export type ZoneGeoJson = GeoJsonFeature & {
  properties?: Zone;
};

export type ZoneJsonLd = Zone;

export type ZoneCollectionGeoJson = GeoJsonFeatureCollection & {
  features?: {
    properties?: Zone;
  }[];
};

export interface ZoneCollectionJsonLd {
  "@context"?: JsonLdContext;
  "@graph"?: Zone[];
}

/** An object representing a zone area forecast. */
export interface ZoneForecast {
  "@context"?: JsonLdContext;
  /** A geometry represented in Well-Known Text (WKT) format. */
  geometry?: GeometryString;
  /**
   * An API link to the zone this forecast is for.
   * @format uri
   */
  zone?: string;
  /**
   * The time this zone forecast product was published.
   * @format date-time
   */
  updated?: string;
  /** An array of forecast periods. */
  periods?: {
    /** A sequential identifier number. */
    number: number;
    /** A textual description of the period. */
    name: string;
    /** A detailed textual forecast for the period. */
    detailedForecast: string;
  }[];
}

export type ZoneForecastGeoJson = GeoJsonFeature & {
  /** An object representing a zone area forecast. */
  properties?: ZoneForecast;
};

export type ZoneForecastJsonLd = ZoneForecast;
