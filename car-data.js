'use strict';
// Довідники для техпаспорта: двигуни, кольори, коробки, приводи, кузови.

// Типові двигуни моделей (за різні роки / покоління).
// b — бензин, d — дизель, h — гібрид, p — плагін-гібрид, e — електро
const ENGINE_DB = {
  'Acura': { 'MDX': 'b3.5 b3.7 h3.0', 'RDX': 'b2.0 b2.3 b3.5', 'TLX': 'b2.0 b2.4 b3.5', 'ILX': 'b2.0 b2.4 h1.5', 'ZDX': 'b3.7 e' },
  'Alfa Romeo': { '147': 'b1.6 b2.0 d1.9', '156': 'b1.6 b2.0 d1.9', '159': 'b1.75 b1.8 b2.2 b3.2 d1.9 d2.0 d2.4', 'Giulia': 'b2.0 b2.9 d2.2', 'Stelvio': 'b2.0 b2.9 d2.2', 'Giulietta': 'b1.4 b1.75 d1.6 d2.0', 'MiTo': 'b0.9 b1.4 d1.3', 'Tonale': 'h1.5 p1.3 d1.6' },
  'Audi': {
    'A3': 'b1.0 b1.2 b1.4 b1.5 b1.6 b1.8 b2.0 d1.6 d1.9 d2.0 p1.4', 'A4': 'b1.6 b1.8 b2.0 b3.0 b3.2 d1.9 d2.0 d2.5 d2.7 d3.0',
    'A4 allroad': 'b2.0 d2.0 d3.0', 'A5': 'b1.8 b2.0 b3.2 d2.0 d2.7 d3.0', 'A6': 'b1.8 b2.0 b2.4 b2.8 b3.0 b3.2 d1.9 d2.0 d2.5 d2.7 d3.0',
    'A6 allroad': 'b2.7 b3.0 d2.7 d3.0', 'A7': 'b2.8 b3.0 d3.0', 'A8': 'b3.0 b4.0 b4.2 d3.0 d4.2', 'Q2': 'b1.0 b1.4 b1.5 b2.0 d1.6 d2.0',
    'Q3': 'b1.4 b1.5 b2.0 d2.0', 'Q5': 'b2.0 b3.0 b3.2 d2.0 d3.0 p2.0', 'Q7': 'b3.0 b3.6 b4.2 d3.0 d4.2 p3.0', 'Q8': 'b3.0 b4.0 d3.0',
    'e-tron': 'e', 'e-tron GT': 'e', 'Q4 e-tron': 'e', 'Q8 e-tron': 'e', 'TT': 'b1.8 b2.0 b2.5 b3.2 d2.0', '80': 'b1.6 b1.8 b2.0 b2.3 d1.6 d1.9', '100': 'b1.8 b2.0 b2.3 b2.8 d2.4 d2.5',
  },
  'BMW': {
    '1 Series': 'b1.5 b1.6 b2.0 b3.0 d1.5 d2.0', '2 Series': 'b1.5 b2.0 b3.0 d2.0', '3 Series': 'b1.6 b1.8 b2.0 b2.5 b3.0 d2.0 d3.0 p2.0',
    '4 Series': 'b2.0 b3.0 d2.0 d3.0', '5 Series': 'b2.0 b2.5 b3.0 b4.4 d2.0 d2.5 d3.0 p2.0', '7 Series': 'b3.0 b4.4 b6.0 d3.0 p3.0',
    'X1': 'b1.5 b2.0 d1.5 d2.0 p1.5', 'X2': 'b1.5 b2.0 d2.0 p1.5', 'X3': 'b2.0 b2.5 b3.0 d2.0 d3.0 p2.0', 'X4': 'b2.0 b3.0 d2.0 d3.0',
    'X5': 'b3.0 b4.4 b4.8 d3.0 p2.0 p3.0', 'X6': 'b3.0 b4.4 d3.0', 'X7': 'b3.0 b4.4 d3.0', 'Z4': 'b2.0 b2.5 b3.0',
    'i3': 'e', 'i4': 'e', 'i5': 'e', 'i7': 'e', 'iX': 'e', 'iX1': 'e', 'iX3': 'e', 'M3': 'b3.0 b3.2 b4.0', 'M5': 'b4.4 b5.0',
  },
  'BYD': { 'Atto 3': 'e', 'Dolphin': 'e', 'e2': 'e', 'Han': 'e p1.5 p2.0', 'Qin Plus': 'e p1.5', 'Seagull': 'e', 'Seal': 'e', 'Song Plus': 'e p1.5', 'Tang': 'e p1.5 p2.0', 'Yuan Plus': 'e' },
  'Cadillac': { 'ATS': 'b2.0 b2.5 b3.6', 'CT6': 'b2.0 b3.0 b3.6', 'Escalade': 'b6.0 b6.2 d3.0', 'Lyriq': 'e', 'SRX': 'b3.0 b3.6 b4.6', 'XT5': 'b2.0 b3.6' },
  'Chery': { 'Amulet': 'b1.6', 'Arrizo 5': 'b1.5', 'Elara': 'b1.5 b2.0', 'Jaggi': 'b1.3', 'Kimo': 'b1.3', 'QQ': 'b0.8 b1.1', 'Tiggo 2': 'b1.5', 'Tiggo 4': 'b1.5', 'Tiggo 7': 'b1.5 b1.6 b2.0', 'Tiggo 8': 'b1.5 b1.6 b2.0' },
  'Chevrolet': {
    'Aveo': 'b1.2 b1.4 b1.5 b1.6 d1.3', 'Bolt': 'e', 'Camaro': 'b2.0 b3.6 b6.2', 'Captiva': 'b2.4 b3.0 b3.2 d2.0 d2.2', 'Cruze': 'b1.4 b1.6 b1.8 d1.7 d2.0',
    'Epica': 'b2.0 b2.5 d2.0', 'Equinox': 'b1.5 b2.0 b2.4 d1.6', 'Lacetti': 'b1.4 b1.6 b1.8', 'Malibu': 'b1.5 b2.0 b2.4 b2.5', 'Niva': 'b1.7',
    'Spark': 'b0.8 b1.0 b1.2 e', 'Tahoe': 'b5.3 b6.2 d3.0', 'Trax': 'b1.4 b1.8 d1.7', 'Volt': 'p1.4 p1.5',
  },
  'Chrysler': { '300': 'b2.7 b3.5 b3.6 b5.7 d3.0', 'Pacifica': 'b3.6 p3.6', 'PT Cruiser': 'b1.6 b2.0 b2.4 d2.2', 'Sebring': 'b2.0 b2.4 b2.7 d2.0', 'Voyager': 'b2.4 b3.3 b3.8 d2.5 d2.8' },
  'Citroen': {
    'Berlingo': 'b1.2 b1.4 b1.6 d1.5 d1.6 d2.0 e', 'C-Elysee': 'b1.2 b1.6 d1.6', 'C1': 'b1.0 d1.4', 'C3': 'b1.1 b1.2 b1.4 b1.6 d1.4 d1.5 d1.6',
    'C3 Aircross': 'b1.2 d1.5 d1.6', 'C4': 'b1.2 b1.4 b1.6 b2.0 d1.5 d1.6 d2.0 e', 'C4 Picasso': 'b1.2 b1.6 b1.8 b2.0 d1.6 d2.0',
    'C5': 'b1.6 b1.8 b2.0 b3.0 d1.6 d2.0 d2.2 d2.7', 'C5 Aircross': 'b1.2 b1.6 d1.5 d2.0 p1.6', 'Jumper': 'd2.0 d2.2 d3.0', 'Jumpy': 'd1.5 d1.6 d2.0 e', 'SpaceTourer': 'd1.5 d1.6 d2.0 e',
  },
  'Cupra': { 'Born': 'e', 'Formentor': 'b1.5 b2.0 p1.4', 'Leon': 'b1.5 b2.0 p1.4' },
  'Dacia': { 'Dokker': 'b1.2 b1.6 d1.5', 'Duster': 'b1.0 b1.2 b1.3 b1.6 b2.0 d1.5', 'Jogger': 'b1.0 h1.6', 'Lodgy': 'b1.2 b1.6 d1.5', 'Logan': 'b0.9 b1.0 b1.4 b1.6 d1.5', 'Sandero': 'b0.9 b1.0 b1.2 b1.4 b1.6 d1.5', 'Spring': 'e' },
  'Daewoo': { 'Gentra': 'b1.5', 'Lanos': 'b1.4 b1.5 b1.6', 'Matiz': 'b0.8 b1.0', 'Nexia': 'b1.5 b1.6', 'Nubira': 'b1.6 b1.8 b2.0', 'Sens': 'b1.3' },
  'Dodge': { 'Challenger': 'b3.6 b5.7 b6.2 b6.4', 'Charger': 'b3.6 b5.7 b6.2 b6.4', 'Durango': 'b3.6 b5.7 b6.4', 'Grand Caravan': 'b3.3 b3.6 b3.8 b4.0', 'Journey': 'b2.4 b3.6 d2.0' },
  'Fiat': {
    '500': 'b0.9 b1.2 b1.4 d1.3 e', '500L': 'b0.9 b1.4 d1.3 d1.6', '500X': 'b1.0 b1.3 b1.4 b1.6 d1.3 d1.6 d2.0', 'Doblo': 'b1.4 b1.6 d1.3 d1.6 d1.9 d2.0',
    'Ducato': 'd2.2 d2.3 d2.8 d3.0 e', 'Freemont': 'b2.4 b3.6 d2.0', 'Panda': 'b0.9 b1.1 b1.2 d1.3 h1.0', 'Punto': 'b1.2 b1.4 d1.3 d1.9', 'Tipo': 'b1.0 b1.4 b1.6 d1.3 d1.6',
  },
  'Ford': {
    'C-Max': 'b1.0 b1.6 b1.8 b2.0 d1.5 d1.6 d2.0 p2.0', 'Edge': 'b2.0 b2.7 b3.5 d2.0', 'Escape': 'b1.5 b2.0 b2.5 h2.5 p2.5',
    'Explorer': 'b2.3 b3.5 b4.0 b4.6 h3.3 p3.0', 'F-150': 'b2.7 b3.3 b3.5 b4.6 b5.0 b5.4 d3.0 h3.5 e',
    'Fiesta': 'b1.0 b1.1 b1.25 b1.4 b1.5 b1.6 d1.4 d1.5 d1.6', 'Focus': 'b1.0 b1.4 b1.5 b1.6 b1.8 b2.0 b2.3 b2.5 d1.5 d1.6 d1.8 d2.0 e',
    'Fusion': 'b1.4 b1.5 b1.6 b2.0 b2.5 d1.4 d1.6 h2.0 p2.0', 'Galaxy': 'b1.5 b2.0 b2.3 d1.8 d2.0 h2.5', 'Kuga': 'b1.5 b1.6 b2.0 b2.5 d1.5 d2.0 h2.5 p2.5',
    'Mondeo': 'b1.5 b1.6 b1.8 b2.0 b2.3 b2.5 b3.0 d1.6 d1.8 d2.0 d2.2 h2.0', 'Mustang': 'b2.3 b3.7 b4.0 b4.6 b5.0', 'Mustang Mach-E': 'e',
    'Puma': 'b1.0 h1.0', 'Ranger': 'b2.3 d2.0 d2.2 d2.5 d3.0 d3.2', 'S-Max': 'b1.5 b2.0 b2.3 d1.8 d2.0 h2.5',
    'Transit': 'b2.3 d2.0 d2.2 d2.4 d3.2 e', 'Transit Connect': 'b1.0 b1.6 d1.5 d1.6 d1.8', 'Transit Custom': 'd2.0 d2.2 p1.0 e',
  },
  'Geely': { 'Atlas': 'b1.8 b2.0 b2.4', 'CK': 'b1.5', 'Coolray': 'b1.5', 'Emgrand 7': 'b1.5 b1.8', 'Emgrand EC7': 'b1.5 b1.8', 'Emgrand X7': 'b1.8 b2.0 b2.4', 'GC6': 'b1.5', 'Geometry C': 'e', 'MK': 'b1.5 b1.6', 'Monjaro': 'b2.0', 'Tugella': 'b2.0' },
  'Genesis': { 'G70': 'b2.0 b3.3 d2.2', 'G80': 'b2.5 b3.3 b3.5 e', 'G90': 'b3.3 b3.5 b5.0', 'GV60': 'e', 'GV70': 'b2.5 b3.5 d2.2 e', 'GV80': 'b2.5 b3.5 d3.0' },
  'GMC': { 'Acadia': 'b2.5 b3.6', 'Sierra': 'b2.7 b5.3 b6.2 d3.0', 'Terrain': 'b1.5 b2.0 b2.4 b3.6', 'Yukon': 'b5.3 b6.2 d3.0' },
  'Haval': { 'Dargo': 'b2.0', 'F7': 'b1.5 b2.0', 'H2': 'b1.5', 'H6': 'b1.5 b2.0 h1.5', 'Jolion': 'b1.5 h1.5' },
  'Honda': {
    'Accord': 'b1.5 b2.0 b2.4 b3.5 d2.2 h2.0', 'City': 'b1.5', 'Civic': 'b1.0 b1.4 b1.5 b1.6 b1.8 b2.0 d1.6 d2.2 h1.3 h2.0', 'CR-V': 'b1.5 b2.0 b2.4 d1.6 d2.2 h2.0',
    'CR-Z': 'h1.5', 'e:NS1': 'e', 'HR-V': 'b1.5 b1.6 b1.8 d1.6 h1.5', 'Insight': 'h1.3 h1.5', 'Jazz': 'b1.2 b1.3 b1.4 b1.5 h1.3 h1.5', 'Pilot': 'b3.5', 'Ridgeline': 'b3.5',
  },
  'Hyundai': {
    'Accent': 'b1.4 b1.5 b1.6 d1.5', 'Bayon': 'b1.0 b1.2', 'Creta': 'b1.6 b2.0', 'Elantra': 'b1.6 b1.8 b2.0 d1.6 h1.6', 'Genesis': 'b2.0 b3.8',
    'Getz': 'b1.1 b1.3 b1.4 b1.6 d1.5', 'i10': 'b1.0 b1.1 b1.2', 'i20': 'b1.0 b1.2 b1.4 d1.1 d1.4', 'i30': 'b1.0 b1.4 b1.5 b1.6 b2.0 d1.4 d1.6', 'i40': 'b1.6 b2.0 d1.7',
    'Ioniq': 'h1.6 p1.6 e', 'Ioniq 5': 'e', 'Ioniq 6': 'e', 'ix35': 'b1.6 b2.0 d1.7 d2.0', 'Kona': 'b1.0 b1.6 b2.0 h1.6 e', 'Matrix': 'b1.6 b1.8 d1.5',
    'Palisade': 'b3.5 b3.8 d2.2', 'Santa Fe': 'b2.0 b2.4 b2.5 b2.7 b3.3 b3.5 d2.0 d2.2 h1.6 p1.6', 'Sonata': 'b1.6 b2.0 b2.4 b2.5 b3.3 h2.0', 'Staria': 'b3.5 d2.2',
    'Tucson': 'b1.6 b2.0 b2.4 b2.7 d1.6 d2.0 h1.6 p1.6', 'Veloster': 'b1.6 b2.0',
  },
  'Infiniti': { 'EX': 'b2.5 b3.5 b3.7', 'FX': 'b3.5 b3.7 b4.5 b5.0 d3.0', 'Q50': 'b2.0 b3.0 b3.7 d2.2 h3.5', 'QX50': 'b2.0 b2.5 b3.5 b3.7', 'QX56': 'b5.6', 'QX60': 'b3.5 h2.5', 'QX70': 'b3.7 b5.0 d3.0', 'QX80': 'b5.6' },
  'Jaguar': { 'E-Pace': 'b2.0 d2.0 p1.5', 'F-Pace': 'b2.0 b3.0 b5.0 d2.0 d3.0 p2.0', 'F-Type': 'b2.0 b3.0 b5.0', 'I-Pace': 'e', 'XE': 'b2.0 d2.0', 'XF': 'b2.0 b3.0 b5.0 d2.0 d2.2 d2.7 d3.0', 'XJ': 'b3.0 b5.0 d2.7 d3.0' },
  'Jeep': {
    'Cherokee': 'b2.0 b2.4 b3.2 b3.7 d2.0 d2.2 d2.8', 'Compass': 'b1.3 b1.4 b2.0 b2.4 d1.6 d2.0 p1.3', 'Gladiator': 'b3.6 d3.0',
    'Grand Cherokee': 'b3.6 b4.7 b5.7 b6.4 d3.0 p2.0', 'Renegade': 'b1.0 b1.3 b1.4 b1.6 b2.4 d1.6 d2.0 p1.3', 'Wrangler': 'b2.0 b3.6 b3.8 d2.2 d2.8 p2.0',
  },
  'Kia': {
    'Carens': 'b1.6 b2.0 d1.7', 'Carnival': 'b2.7 b3.3 b3.5 d2.2 d2.9', 'Ceed': 'b1.0 b1.4 b1.5 b1.6 b2.0 d1.4 d1.6 p1.6', 'Cerato': 'b1.6 b2.0 d1.6',
    'EV6': 'e', 'EV9': 'e', 'Forte': 'b1.6 b2.0', 'K5': 'b1.6 b2.0 b2.5', 'Niro': 'h1.6 p1.6 e', 'Optima': 'b1.6 b2.0 b2.4 d1.7 h2.0 p2.0',
    'Picanto': 'b1.0 b1.2', 'ProCeed': 'b1.0 b1.4 b1.5 b1.6 d1.6', 'Rio': 'b1.0 b1.25 b1.4 b1.6 d1.1 d1.4', 'Sorento': 'b2.4 b2.5 b3.3 b3.5 d2.0 d2.2 d2.5 h1.6 p1.6',
    'Soul': 'b1.6 b2.0 d1.6 e', 'Sportage': 'b1.6 b2.0 b2.4 b2.7 d1.6 d1.7 d2.0 h1.6 p1.6', 'Stinger': 'b2.0 b2.5 b3.3 d2.2', 'Stonic': 'b1.0 b1.2 b1.4 d1.6', 'XCeed': 'b1.0 b1.4 b1.5 b1.6 d1.6 p1.6',
  },
  'Land Rover': {
    'Defender': 'b2.0 b3.0 b5.0 d2.0 d2.2 d2.4 d3.0 p2.0', 'Discovery': 'b2.0 b3.0 b4.0 b4.4 d2.0 d2.7 d3.0', 'Discovery Sport': 'b2.0 d2.0 d2.2 p1.5',
    'Freelander': 'b1.8 b2.5 b3.2 d2.0 d2.2', 'Range Rover': 'b3.0 b4.4 b5.0 d3.0 d3.6 d4.4 p3.0', 'Range Rover Evoque': 'b2.0 d2.0 d2.2 p1.5',
    'Range Rover Sport': 'b3.0 b4.2 b5.0 d2.7 d3.0 d3.6 p2.0 p3.0', 'Range Rover Velar': 'b2.0 b3.0 d2.0 d3.0 p2.0',
  },
  'Lexus': { 'CT': 'h1.8', 'ES': 'b2.5 b3.5 h2.5', 'GS': 'b2.0 b2.5 b3.0 b3.5 h3.5', 'GX': 'b4.6 b4.7', 'IS': 'b2.0 b2.5 b3.5 d2.2 h2.5', 'LS': 'b3.5 b4.6 h3.5 h5.0', 'LX': 'b3.5 b4.7 b5.7 d3.3 d4.5', 'NX': 'b2.0 b2.5 h2.5 p2.5', 'RC': 'b2.0 b3.5 h2.5', 'RX': 'b2.0 b2.7 b3.5 h2.5 h3.3 h3.5', 'UX': 'b2.0 h2.0 e' },
  'Lincoln': { 'Aviator': 'b3.0 p3.0', 'Continental': 'b2.7 b3.0 b3.7', 'MKC': 'b2.0 b2.3', 'MKX': 'b2.7 b3.7', 'MKZ': 'b2.0 b3.5 b3.7 h2.0', 'Nautilus': 'b2.0 b2.7', 'Navigator': 'b3.5 b5.4' },
  'Mazda': {
    '2': 'b1.3 b1.5 d1.4 d1.5 h1.5', '3': 'b1.5 b1.6 b2.0 b2.5 d1.6 d1.8 d2.0 d2.2', '5': 'b1.8 b2.0 d1.6 d2.0', '6': 'b1.8 b2.0 b2.3 b2.5 d2.0 d2.2',
    'CX-3': 'b2.0 d1.5 d1.8', 'CX-30': 'b2.0 b2.5 d1.8', 'CX-5': 'b2.0 b2.5 d2.2', 'CX-60': 'b3.3 d3.3 p2.5', 'CX-7': 'b2.3 b2.5 d2.2', 'CX-9': 'b2.5 b3.5 b3.7',
    'CX-90': 'b3.3 p2.5', 'MX-5': 'b1.5 b1.6 b1.8 b2.0', 'MX-30': 'e', 'RX-8': 'b1.3', 'Tribute': 'b2.0 b2.3 b3.0',
  },
  'Mercedes-Benz': {
    'A-Class': 'b1.3 b1.5 b1.6 b2.0 d1.5 d1.8 d2.0 d2.1 p1.3', 'B-Class': 'b1.3 b1.5 b1.6 b2.0 d1.5 d1.8 d2.0 d2.1', 'C-Class': 'b1.5 b1.6 b1.8 b2.0 b3.0 d1.6 d2.0 d2.1 d3.0 p2.0',
    'CLA': 'b1.3 b1.6 b2.0 d1.5 d2.1', 'CLS': 'b3.0 b3.5 b5.5 d2.1 d3.0', 'E-Class': 'b1.8 b2.0 b3.0 b3.5 d2.0 d2.1 d3.0 p2.0', 'G-Class': 'b4.0 b5.5 d3.0',
    'GL': 'b4.7 b5.5 d3.0', 'GLA': 'b1.3 b1.6 b2.0 d1.5 d2.1', 'GLB': 'b1.3 b2.0 d2.0', 'GLC': 'b2.0 b3.0 d2.0 d2.1 p2.0', 'GLE': 'b2.0 b3.0 b3.5 d2.1 d2.9 d3.0 p2.0',
    'GLK': 'b2.0 b3.5 d2.1 d3.0', 'GLS': 'b3.0 b4.0 d2.9 d3.0', 'ML': 'b3.5 b5.5 d2.1 d3.0', 'S-Class': 'b3.0 b4.0 b4.7 d2.9 d3.0 p3.0',
    'Sprinter': 'd2.1 d2.2 d2.7 d3.0 e', 'V-Class': 'd2.0 d2.1 d2.2 e', 'Viano': 'b3.2 b3.5 d2.1 d2.2 d3.0', 'Vito': 'd1.6 d2.0 d2.1 d2.2 d3.0 e',
    'EQA': 'e', 'EQB': 'e', 'EQC': 'e', 'EQE': 'e', 'EQS': 'e',
  },
  'MG': { '3': 'b1.5 h1.5', '4': 'e', '5': 'b1.5 e', 'HS': 'b1.5 b2.0 p1.5', 'Marvel R': 'e', 'ZS': 'b1.0 b1.5 e' },
  'MINI': { 'Clubman': 'b1.5 b1.6 b2.0 d1.5 d2.0', 'Cooper': 'b1.5 b1.6 d1.5 d1.6 e', 'Cooper S': 'b1.6 b2.0', 'Countryman': 'b1.5 b1.6 b2.0 d1.6 d2.0 p1.5 e' },
  'Mitsubishi': {
    'ASX': 'b1.6 b1.8 b2.0 d1.6 d1.8 d2.2', 'Colt': 'b1.1 b1.3 b1.5 d1.5', 'Eclipse Cross': 'b1.5 b2.0 d2.2 p2.4', 'Galant': 'b2.0 b2.4 b2.5 b3.0',
    'Grandis': 'b2.4 d2.0', 'L200': 'b2.4 d2.2 d2.4 d2.5', 'Lancer': 'b1.3 b1.5 b1.6 b1.8 b2.0 d1.8 d2.0', 'Lancer Evolution': 'b2.0',
    'Outlander': 'b2.0 b2.4 b2.5 b3.0 d2.0 d2.2 p2.0 p2.4', 'Outlander PHEV': 'p2.0 p2.4', 'Pajero': 'b3.0 b3.5 b3.8 d2.5 d2.8 d3.2',
    'Pajero Sport': 'b3.0 d2.4 d2.5 d2.8 d3.2', 'Space Star': 'b1.0 b1.2',
  },
  'Nissan': {
    'Almera': 'b1.5 b1.6 b1.8 d2.2', 'Ariya': 'e', 'Juke': 'b1.0 b1.2 b1.6 d1.5 h1.6', 'Leaf': 'e', 'Micra': 'b0.9 b1.0 b1.2 b1.4 d1.5', 'Murano': 'b3.5 h2.5',
    'Navara': 'b2.5 d2.3 d2.5 d3.0', 'Note': 'b1.2 b1.4 b1.6 d1.5 h1.2', 'Pathfinder': 'b3.5 b4.0 d2.5 d3.0', 'Patrol': 'b4.8 b5.6 d2.8 d3.0 d4.2',
    'Primera': 'b1.6 b1.8 b2.0 d1.9 d2.2', 'Qashqai': 'b1.2 b1.3 b1.6 b2.0 d1.5 d1.6 d2.0 h1.5', 'Rogue': 'b1.5 b2.5 h2.0', 'Sentra': 'b1.6 b1.8 b2.0',
    'Teana': 'b2.0 b2.3 b2.5 b3.5', 'Tiida': 'b1.6 b1.8 d1.5', 'X-Trail': 'b1.6 b2.0 b2.5 d1.6 d2.0 d2.2 h1.5',
  },
  'Opel': {
    'Antara': 'b2.4 b3.0 b3.2 d2.0 d2.2', 'Astra': 'b1.0 b1.2 b1.4 b1.6 b1.8 b2.0 d1.3 d1.5 d1.6 d1.7 d1.9 d2.0 p1.6', 'Combo': 'b1.4 b1.6 d1.3 d1.5 d1.6 e',
    'Corsa': 'b1.0 b1.2 b1.4 b1.6 d1.3 d1.5 d1.7 e', 'Crossland': 'b1.2 d1.5 d1.6', 'Frontera': 'b2.0 b2.2 b3.2 d2.2 d2.5', 'Grandland': 'b1.2 b1.6 d1.5 d2.0 p1.6',
    'Insignia': 'b1.4 b1.5 b1.6 b1.8 b2.0 b2.8 d1.6 d2.0', 'Meriva': 'b1.4 b1.6 b1.8 d1.3 d1.6 d1.7', 'Mokka': 'b1.2 b1.4 b1.6 d1.5 d1.6 d1.7 e',
    'Movano': 'd2.2 d2.3 d2.5 e', 'Omega': 'b2.0 b2.2 b2.5 b2.6 b3.0 b3.2 d2.2 d2.5', 'Vectra': 'b1.6 b1.8 b2.0 b2.2 b2.8 b3.2 d1.9 d2.0 d2.2 d3.0',
    'Vivaro': 'd1.6 d1.9 d2.0 d2.5 e', 'Zafira': 'b1.4 b1.6 b1.8 b2.2 d1.6 d1.7 d1.9 d2.0',
  },
  'Peugeot': {
    '107': 'b1.0 d1.4', '108': 'b1.0 b1.2', '206': 'b1.1 b1.4 b1.6 b2.0 d1.4 d1.6 d2.0', '207': 'b1.4 b1.6 d1.4 d1.6', '208': 'b1.0 b1.2 b1.4 b1.6 d1.4 d1.5 d1.6 e',
    '301': 'b1.2 b1.6 d1.6', '307': 'b1.4 b1.6 b2.0 d1.4 d1.6 d2.0', '308': 'b1.2 b1.4 b1.6 b2.0 d1.5 d1.6 d2.0 p1.6', '406': 'b1.8 b2.0 b3.0 d1.9 d2.0 d2.2',
    '407': 'b1.8 b2.0 b2.2 b3.0 d1.6 d2.0 d2.2 d2.7', '408': 'b1.2 b1.6 d1.6 p1.6', '508': 'b1.6 d1.5 d1.6 d2.0 d2.2 h2.0 p1.6',
    '2008': 'b1.2 b1.6 d1.5 d1.6 e', '3008': 'b1.2 b1.6 d1.5 d1.6 d2.0 h2.0 p1.6', '4008': 'b2.0 d1.6 d1.8', '5008': 'b1.2 b1.6 d1.5 d1.6 d2.0',
    'Boxer': 'd2.0 d2.2 d3.0', 'Expert': 'd1.5 d1.6 d2.0 e', 'Partner': 'b1.4 b1.6 d1.5 d1.6 d2.0 e', 'Rifter': 'b1.2 d1.5 e', 'Traveller': 'd1.5 d1.6 d2.0 e',
  },
  'Porsche': { '911': 'b3.0 b3.4 b3.6 b3.8 b4.0', 'Boxster': 'b2.0 b2.5 b2.7 b3.2 b3.4 b4.0', 'Cayenne': 'b3.0 b3.6 b4.0 b4.5 b4.8 d3.0 d4.2 p3.0', 'Cayman': 'b2.0 b2.7 b3.4 b4.0', 'Macan': 'b2.0 b2.9 b3.0 b3.6 d3.0 e', 'Panamera': 'b2.9 b3.0 b3.6 b4.0 b4.8 d3.0 d4.0 p2.9', 'Taycan': 'e' },
  'Ram': { '1500': 'b3.6 b5.7 d3.0', '2500': 'b6.4 d6.7', 'ProMaster': 'b3.6 d3.0 e' },
  'Renault': {
    'Arkana': 'b1.3 b1.6 h1.6', 'Captur': 'b0.9 b1.0 b1.2 b1.3 d1.5 h1.6 p1.6', 'Clio': 'b0.9 b1.0 b1.2 b1.4 b1.6 d1.5 h1.6', 'Dokker': 'b1.2 b1.6 d1.5',
    'Duster': 'b1.2 b1.3 b1.6 b2.0 d1.5', 'Fluence': 'b1.6 b2.0 d1.5 e', 'Kadjar': 'b1.2 b1.3 b1.6 d1.5 d1.6 d1.7', 'Kangoo': 'b1.2 b1.4 b1.6 d1.5 e',
    'Koleos': 'b2.0 b2.5 d1.7 d2.0', 'Laguna': 'b1.6 b1.8 b2.0 d1.5 d1.9 d2.0 d2.2', 'Logan': 'b0.9 b1.0 b1.4 b1.6 d1.5', 'Master': 'd2.2 d2.3 d2.5 d3.0 e',
    'Megane': 'b1.2 b1.3 b1.4 b1.6 b2.0 d1.5 d1.6 d1.9 p1.6 e', 'Sandero': 'b0.9 b1.0 b1.2 b1.4 b1.6 d1.5', 'Scenic': 'b1.2 b1.3 b1.4 b1.6 b2.0 d1.5 d1.6 d1.9 e',
    'Symbol': 'b1.4 b1.6 d1.5', 'Talisman': 'b1.3 b1.6 b1.8 d1.6 d1.7 d2.0', 'Trafic': 'd1.6 d1.9 d2.0 d2.5', 'Twingo': 'b0.9 b1.0 b1.2 e', 'Zoe': 'e',
  },
  'Seat': { 'Alhambra': 'b1.4 b1.8 b2.0 d1.9 d2.0', 'Altea': 'b1.2 b1.4 b1.6 b1.8 b2.0 d1.6 d1.9 d2.0', 'Arona': 'b1.0 b1.5 d1.6', 'Ateca': 'b1.0 b1.4 b1.5 b2.0 d1.6 d2.0', 'Ibiza': 'b1.0 b1.2 b1.4 b1.6 d1.2 d1.4 d1.6 d1.9', 'Leon': 'b1.0 b1.2 b1.4 b1.5 b1.6 b1.8 b2.0 d1.6 d1.9 d2.0 p1.4', 'Tarraco': 'b1.5 b2.0 d2.0 p1.4', 'Toledo': 'b1.2 b1.4 b1.6 d1.6 d1.9' },
  'Skoda': {
    'Elroq': 'e', 'Enyaq': 'e', 'Fabia': 'b1.0 b1.2 b1.4 b1.6 d1.2 d1.4 d1.6 d1.9', 'Felicia': 'b1.3 b1.6 d1.9', 'Kamiq': 'b1.0 b1.5 d1.6',
    'Karoq': 'b1.0 b1.5 b2.0 d1.6 d2.0', 'Kodiaq': 'b1.4 b1.5 b2.0 d2.0', 'Octavia': 'b1.0 b1.2 b1.4 b1.5 b1.6 b1.8 b2.0 d1.6 d1.9 d2.0 p1.4',
    'Octavia Tour': 'b1.4 b1.6 b1.8 d1.9', 'Rapid': 'b1.0 b1.2 b1.4 b1.6 d1.4 d1.6', 'Roomster': 'b1.2 b1.4 b1.6 d1.2 d1.4 d1.6 d1.9',
    'Scala': 'b1.0 b1.5 d1.6', 'Superb': 'b1.4 b1.5 b1.8 b2.0 b2.8 b3.6 d1.6 d1.9 d2.0 d2.5 p1.4', 'Yeti': 'b1.2 b1.4 b1.8 d1.6 d2.0',
  },
  'Smart': { 'ForFour': 'b0.9 b1.0 b1.1 b1.3 b1.5 d1.5 e', 'ForTwo': 'b0.7 b0.9 b1.0 d0.8 e', '#1': 'e' },
  'Subaru': { 'BRZ': 'b2.0 b2.4', 'Crosstrek': 'b2.0 b2.5 h2.0', 'Forester': 'b2.0 b2.5 d2.0 h2.0', 'Impreza': 'b1.5 b1.6 b2.0 b2.5 d2.0', 'Legacy': 'b2.0 b2.5 b3.0 b3.6 d2.0', 'Outback': 'b2.0 b2.4 b2.5 b3.0 b3.6 d2.0', 'Solterra': 'e', 'Tribeca': 'b3.0 b3.6', 'WRX': 'b2.0 b2.4 b2.5', 'XV': 'b1.6 b2.0 d2.0 h2.0' },
  'Suzuki': { 'Baleno': 'b1.0 b1.2', 'Grand Vitara': 'b1.6 b2.0 b2.4 b2.7 b3.2 d1.9 d2.0', 'Ignis': 'b1.2 b1.3 h1.2', 'Jimny': 'b1.3 b1.5 d1.5', 'Liana': 'b1.3 b1.6 d1.4', 'S-Cross': 'b1.0 b1.4 b1.6 d1.6 h1.4', 'Splash': 'b1.0 b1.2 d1.3', 'Swift': 'b1.0 b1.2 b1.3 b1.5 b1.6 d1.3 h1.2', 'SX4': 'b1.5 b1.6 b2.0 d1.6 d1.9 d2.0', 'Vitara': 'b1.0 b1.4 b1.6 d1.6 h1.4' },
  'Tesla': { 'Cybertruck': 'e', 'Model 3': 'e', 'Model S': 'e', 'Model X': 'e', 'Model Y': 'e' },
  'Toyota': {
    '4Runner': 'b2.7 b4.0 b4.7 h2.4', 'Auris': 'b1.2 b1.33 b1.6 d1.4 d2.0 d2.2 h1.8', 'Avensis': 'b1.6 b1.8 b2.0 b2.4 d2.0 d2.2', 'bZ4X': 'e',
    'C-HR': 'b1.2 h1.8 h2.0', 'Camry': 'b2.0 b2.4 b2.5 b3.5 h2.5', 'Corolla': 'b1.33 b1.4 b1.6 b1.8 b2.0 d1.4 d2.0 h1.8 h2.0', 'Corolla Cross': 'b1.8 b2.0 h1.8 h2.0',
    'Fortuner': 'b2.7 b4.0 d2.4 d2.8', 'GR86': 'b2.4', 'Highlander': 'b2.4 b2.7 b3.5 h2.5 h3.5', 'Hilux': 'b2.7 d2.4 d2.5 d2.8 d3.0',
    'Land Cruiser': 'b3.5 b4.0 b4.6 b4.7 d3.3 d4.2 d4.5', 'Land Cruiser Prado': 'b2.7 b4.0 d2.8 d3.0 h2.4', 'Prius': 'h1.5 h1.8 h2.0 p1.8 p2.0',
    'RAV4': 'b2.0 b2.4 b2.5 b3.5 d2.0 d2.2 h2.5 p2.5', 'Sequoia': 'b4.6 b5.7 h3.4', 'Sienna': 'b3.3 b3.5 h2.5', 'Tundra': 'b3.4 b4.6 b5.7 h3.4',
    'Venza': 'b2.7 b3.5 h2.5', 'Yaris': 'b1.0 b1.33 b1.5 d1.4 h1.5', 'Yaris Cross': 'b1.5 h1.5',
  },
  'Volkswagen': {
    'Amarok': 'd2.0 d3.0', 'Arteon': 'b1.5 b2.0 d2.0 p1.4', 'Atlas': 'b2.0 b3.6', 'Bora': 'b1.4 b1.6 b1.8 b2.0 d1.9', 'Caddy': 'b1.2 b1.4 b1.6 d1.6 d1.9 d2.0',
    'Crafter': 'd2.0 d2.5 e', 'e-Golf': 'e', 'Golf': 'b1.0 b1.2 b1.4 b1.5 b1.6 b2.0 d1.6 d1.9 d2.0 p1.4', 'Golf Plus': 'b1.2 b1.4 b1.6 d1.6 d1.9 d2.0',
    'ID.3': 'e', 'ID.4': 'e', 'ID.5': 'e', 'ID.6': 'e', 'Jetta': 'b1.4 b1.6 b1.8 b2.0 b2.5 d1.6 d2.0 h1.4', 'Multivan': 'b2.0 d2.0 d2.5 p1.4',
    'Passat': 'b1.4 b1.6 b1.8 b2.0 b3.6 d1.6 d1.9 d2.0 p1.4', 'Passat CC': 'b1.8 b2.0 b3.6 d2.0', 'Polo': 'b1.0 b1.2 b1.4 b1.6 d1.4 d1.6',
    'Scirocco': 'b1.4 b2.0 d2.0', 'Sharan': 'b1.4 b1.8 b2.0 d1.9 d2.0', 'T-Cross': 'b1.0 b1.5 d1.6', 'T-Roc': 'b1.0 b1.5 b2.0 d1.6 d2.0', 'Taigo': 'b1.0 b1.5',
    'Tiguan': 'b1.4 b1.5 b2.0 d2.0 p1.4', 'Touareg': 'b3.0 b3.6 b4.2 d2.5 d3.0 d4.2 h3.0 p3.0', 'Touran': 'b1.2 b1.4 b1.6 d1.6 d1.9 d2.0',
    'Transporter': 'b2.0 d1.9 d2.0 d2.5', 'Up': 'b1.0 e',
  },
  'Volvo': {
    'C30': 'b1.6 b2.0 b2.4 b2.5 d1.6 d2.0', 'C40': 'e', 'EX30': 'e', 'EX90': 'e', 'S40': 'b1.6 b1.8 b2.0 b2.4 b2.5 d1.6 d2.0', 'S60': 'b1.6 b2.0 b2.4 b2.5 b3.0 d2.0 d2.4 p2.0',
    'S80': 'b2.0 b2.5 b3.0 b3.2 b4.4 d2.0 d2.4', 'S90': 'b2.0 d2.0 p2.0', 'V40': 'b1.5 b1.6 b2.0 d1.6 d2.0', 'V50': 'b1.6 b1.8 b2.0 b2.4 b2.5 d1.6 d2.0',
    'V60': 'b1.6 b2.0 b2.5 b3.0 d2.0 d2.4 p2.0', 'V70': 'b2.0 b2.4 b2.5 b3.0 b3.2 d2.0 d2.4', 'V90': 'b2.0 d2.0 p2.0',
    'XC40': 'b1.5 b2.0 d2.0 p1.5 e', 'XC60': 'b2.0 b2.5 b3.0 b3.2 d2.0 d2.4 p2.0', 'XC70': 'b2.5 b3.0 b3.2 d2.0 d2.4', 'XC90': 'b2.0 b2.5 b2.9 b3.2 b4.4 d2.0 d2.4 p2.0',
  },
  'Zeekr': { '001': 'e', '007': 'e', '7X': 'e', 'X': 'e' },
  'ЗАЗ': { 'Forza': 'b1.5', 'Lanos': 'b1.4 b1.5', 'Sens': 'b1.3', 'Vida': 'b1.5', 'Таврія': 'b1.1 b1.2 b1.3', 'Славута': 'b1.1 b1.2 b1.3', 'Запорожець': 'b0.9 b1.2' },
  'Lada (ВАЗ)': { '2101': 'b1.2 b1.3', '2105': 'b1.3 b1.5 b1.6', '2106': 'b1.3 b1.5 b1.6', '2107': 'b1.5 b1.6', '2108': 'b1.3 b1.5', '2109': 'b1.3 b1.5', '2110': 'b1.5 b1.6', '2112': 'b1.5 b1.6', 'Granta': 'b1.6', 'Kalina': 'b1.4 b1.6', 'Largus': 'b1.6', 'Niva': 'b1.7', 'Priora': 'b1.6', 'Vesta': 'b1.6 b1.8', 'XRAY': 'b1.6 b1.8' },
  'ГАЗ': { 'Волга 3110': 'b2.3 b2.4 b2.5', 'Волга 31105': 'b2.3 b2.4 b2.5', 'Газель': 'b2.4 b2.5 b2.7 b2.9 d2.8', 'Соболь': 'b2.4 b2.5 b2.7 b2.9 d2.8' },
  'УАЗ': { '469': 'b2.4 b2.7', 'Hunter': 'b2.7 d2.2', 'Patriot': 'b2.7 d2.2 d2.3', 'Буханка': 'b2.4 b2.7' },
};

const FUEL = { b: 'бензин', d: 'дизель', h: 'гібрид', p: 'плагін-гібрид' };
const engineLabel = code => code === 'e' ? 'Електро' : `${code.slice(1)} ${FUEL[code[0]]}`;
const fuelOrder = s => s === 'Електро' ? 9 : ['бензин', 'дизель', 'гібрид', 'плагін-гібрид'].indexOf(s.split(' ')[1]);

function enginesFor(make, model) {
  const raw = ENGINE_DB[make] && ENGINE_DB[make][model];
  if (!raw) return [];
  return raw.split(' ').map(engineLabel)
    .sort((a, b) => fuelOrder(a) - fuelOrder(b) || parseFloat(a) - parseFloat(b));
}

const GENERIC_VOLUMES = '1.0 1.2 1.3 1.4 1.5 1.6 1.8 2.0 2.2 2.4 2.5 2.7 2.8 3.0 3.2 3.5 4.0 4.4 4.7 5.0 5.7'.split(' ');
const GENERIC_ENGINES = [
  ...GENERIC_VOLUMES.map(v => v + ' бензин'),
  ...GENERIC_VOLUMES.map(v => v + ' дизель'),
  ...['1.5', '1.8', '2.0', '2.5'].map(v => v + ' гібрид'),
  'Електро',
];

const COLORS = {
  'Білий': '#ffffff', 'Чорний': '#111111', 'Сірий': '#8a8d91', 'Сріблястий': '#c9ccd1', 'Графітовий': '#45484d',
  'Синій': '#1f4fbf', 'Темно-синій': '#1b2a4a', 'Блакитний': '#6db3e8', 'Червоний': '#c62828', 'Бордовий': '#6d1a2a',
  'Зелений': '#2e7d32', 'Темно-зелений': '#1f3d2b', 'Бежевий': '#d8c3a5', 'Коричневий': '#6b4a2f', 'Жовтий': '#f2c200',
  'Помаранчевий': '#ef6c00', 'Золотистий': '#c8a24a', 'Фіолетовий': '#6a3fa0', 'Перламутровий': 'linear-gradient(135deg,#fff,#e6dcf2,#d3eef0)',
};

const PICK_LISTS = {
  gearbox: ['Механічна', 'Автомат', 'Типтронік', 'Варіатор (CVT)', 'Робот (AMT)', 'Робот DSG (2 зчеплення)', 'Редуктор (електро)'],
  drive: ['Передній', 'Задній', 'Повний постійний (AWD)', 'Повний підключуваний (4WD)'],
  body: ['Седан', 'Хетчбек', 'Ліфтбек', 'Універсал', 'Кросовер', 'Позашляховик', 'Мінівен', 'Купе', 'Кабріолет', 'Пікап', 'Фургон', 'Мікроавтобус'],
  color: Object.keys(COLORS),
};
