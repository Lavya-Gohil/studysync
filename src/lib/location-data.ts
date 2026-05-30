// Countries and their states/regions for the StudySync location selector.
// Covers major student markets globally.

export interface LocationData {
  [country: string]: string[];
}

export const COUNTRIES: string[] = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'UAE',
  'Singapore',
  'Germany',
  'Netherlands',
  'New Zealand',
  'Ireland',
  'Malaysia',
  'South Africa',
  'Bangladesh',
  'Pakistan',
  'Sri Lanka',
  'Nepal',
  'Philippines',
  'Indonesia',
  'Nigeria',
  'Kenya',
  'Ghana',
  'Other',
];

export const STATES_BY_COUNTRY: LocationData = {
  India: [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal',
  ],
  'United States': [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine',
    'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
    'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
    'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
    'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
    'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia',
    'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
  ],
  'United Kingdom': [
    'England - London', 'England - Manchester', 'England - Birmingham',
    'England - Leeds', 'England - Liverpool', 'England - Sheffield',
    'England - Bristol', 'England - Nottingham', 'England - Newcastle',
    'England - Other', 'Scotland', 'Wales', 'Northern Ireland',
  ],
  Canada: [
    'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick',
    'Newfoundland and Labrador', 'Nova Scotia', 'Ontario', 'Prince Edward Island',
    'Quebec', 'Saskatchewan',
  ],
  Australia: [
    'New South Wales', 'Victoria', 'Queensland', 'Western Australia',
    'South Australia', 'Tasmania', 'Australian Capital Territory',
    'Northern Territory',
  ],
  UAE: [
    'Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain',
    'Ras Al Khaimah', 'Fujairah',
  ],
  Singapore: ['Singapore'],
  Germany: [
    'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen',
    'Hamburg', 'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern',
    'North Rhine-Westphalia', 'Rhineland-Palatinate', 'Saarland', 'Saxony',
    'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia',
  ],
  Netherlands: [
    'Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven',
    'Groningen', 'Tilburg', 'Almere', 'Other',
  ],
  'New Zealand': ['Auckland', 'Wellington', 'Canterbury', 'Waikato', 'Other'],
  Ireland: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Other'],
  Malaysia: ['Kuala Lumpur', 'Selangor', 'Johor', 'Penang', 'Sabah', 'Sarawak', 'Other'],
  'South Africa': ['Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Other'],
  Bangladesh: ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Other'],
  Pakistan: ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad', 'Other'],
  'Sri Lanka': ['Western', 'Central', 'Southern', 'Northern', 'Other'],
  Nepal: ['Bagmati', 'Gandaki', 'Lumbini', 'Other'],
  Philippines: ['Metro Manila', 'Cebu', 'Davao', 'Other'],
  Indonesia: ['Jakarta', 'West Java', 'East Java', 'Bali', 'Other'],
  Nigeria: ['Lagos', 'Abuja', 'Kano', 'Oyo', 'Rivers', 'Other'],
  Kenya: ['Nairobi', 'Mombasa', 'Kisumu', 'Other'],
  Ghana: ['Greater Accra', 'Ashanti', 'Western', 'Other'],
  Other: ['Other'],
};
