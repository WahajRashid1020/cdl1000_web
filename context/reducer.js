export const initState = {
  isDrawer: false,
  isHide: false,
  // loginUser
  user: null,
  // current
  current: 0,
  // Contact
  name: null,
  email: null,
  phone: null,
  // origin
  originState: undefined,
  originCity: undefined,
  originAddress: undefined,
  originLat: undefined,
  originLng: undefined,
  originPostal: undefined,
  // destination
  destinationState: undefined,
  destinationCity: undefined,
  destinationAddress: undefined,
  destinationLat: undefined,
  destinationLng: undefined,
  destinationPostal: undefined,
  // return
  returnState: undefined,
  returnCity: undefined,
  returnAddress: undefined,
  returnLat: undefined,
  returnLng: undefined,
  returnPostal: undefined,
  // promo
  promoCode: null,
  promoData: null,
  // Truckload Edit Fields
  truckData: null,
  volume: null,
  specialReq: null,
  pickupDate: null,
  deliveryDate: null,
  pdate: null,
  equipmentType: null,
  loadType: null,
  // Drayage Edit Fields
  drayageData: null,
  tripType: null,
  commodity: null,
  unloadingType: null,
  hazmat: null,
  weight: null,
  container: null,
  containerSize: null,
  chassis: null,
  chassisDays: null,
  hazmatClass: 1,
  hazmatSubClass: 1,
  // truck and drayage quote count
  truckQuoteCount: 0,
  drayageQuoteCount: 0,
};

const reducer = (state, action) => {
  console.log(action);
  switch (action.type) {
    case "SET_ORIGIN":
      return {
        ...state,
        originState: action.state,
        originCity: action.city,
        originAddress: action.address,
        originLat: action.lat,
        originLng: action.lng,
        originPostal: action.postal,
      };
    case "SET_DESTINATION":
      return {
        ...state,
        destinationState: action.state,
        destinationCity: action.city,
        destinationAddress: action.address,
        destinationLat: action.lat,
        destinationLng: action.lng,
        destinationPostal: action.postal,
      };
    case "SET_RETURN":
      return {
        ...state,
        returnState: action.state,
        returnCity: action.city,
        returnAddress: action.address,
        returnLat: action.lat,
        returnLng: action.lng,
        returnPostal: action.postal,
      };

    case "SET_PROMO":
      return {
        ...state,
        promoCode: action.promoCode,
        promoData: action.promoData,
      };
    case "SET_TRUCKLOAD":
      return {
        ...state,
        volume: action.volume,
        weight: action.weight,
        equipmentType: action.equipmentType,
        loadType: action.loadType,
        commodity: action.commodity,
        specialReq: action.specialReq,
        pickupDate: action.pickupDate,
        deliveryDate: action.deliveryDate,
      };
    case "SET_EQUIPMENT":
      return {
        ...state,
        equipmentType: action.equipmentType,
      };
    case "SET_LOADTYPE":
      return {
        ...state,
        loadType: action.loadType,
      };
    case "SET_VOLUME":
      return {
        ...state,
        volume: action.volume,
      };
    case "SET_SPECIALREQ":
      return {
        ...state,
        specialReq: action.specialReq,
      };
    case "SET_PICKUPDATE":
      return {
        ...state,
        pickupDate: action.pickupDate,
      };
    case "SET_DELIVERYDATE":
      return {
        ...state,
        deliveryDate: action.deliveryDate,
      };
    case "SET_PDATE":
      return {
        ...state,
        pdate: action.pdate,
      };
    case "SET_DRAYAGE":
      return {
        ...state,
        tripType: action.tripType,
        commodity: action.commodity,
        unloadingType: action.unloadingType,
        hazmat: action.hazmat,
        weight: action.weight,
        container: action.container,
        containerSize: action.containerSize,
        chassis: action.chassis,
        chassisDays: action.chassisDays,
      };
    case "SET_HAZMAT":
      return {
        ...state,
        hazmat: action.hazmat,
      };
    case "SET_TRIPTYPE":
      return {
        ...state,
        tripType: action.tripType,
      };
    case "SET_COMMODITY":
      return {
        ...state,
        commodity: action.commodity,
      };
    case "SET_WEIGHT":
      return {
        ...state,
        weight: action.weight,
      };
    case "SET_UNLOADTYPE":
      return {
        ...state,
        unloadingType: action.unloadingType,
      };
    case "SET_CONTAINER":
      return {
        ...state,
        container: action.container,
      };
    case "SET_CONTAINERSIZE":
      return {
        ...state,
        containerSize: action.containerSize,
      };
    case "SET_CHASSIS":
      return {
        ...state,
        chassis: action.chassis,
      };
    case "SET_CHASSISDAYS":
      return {
        ...state,
        chassisDays: action.chassisDays,
      };
    case "SET_CONTACT":
      return {
        ...state,
        name: action.name,
        phone: action.phone,
        email: action.email,
      };
    case "SET_TRUCK_DATA":
      return {
        ...state,
        truckData: action.truckData,
      };
    case "SET_DRAYAGE_DATA":
      return {
        ...state,
        drayageData: action.drayageData,
      };
    case "SET_CURRENT":
      return {
        ...state,
        current: action.current,
      };
    case "SET_TRUCK_QUOTE_COUNT":
      return {
        ...state,
        truckQuoteCount: action.truckQuoteCount,
      };
    case "SET_DRAYAGE_QUOTE_COUNT":
      return {
        ...state,
        drayageQuoteCount: action.drayageQuoteCount,
      };
    default:
      return state;
  }
};

export default reducer;
