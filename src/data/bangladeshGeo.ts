export interface DistrictData {
  name: string;
  nameBn: string;
  upazilas: string[];
}

export interface DivisionData {
  name: string;
  nameBn: string;
  districts: DistrictData[];
}

export const BANGLADESH_DIVISIONS: DivisionData[] = [
  {
    name: 'Dhaka',
    nameBn: 'ঢাকা',
    districts: [
      {
        name: 'Dhaka',
        nameBn: 'ঢাকা',
        upazilas: ['Dhanmondi', 'Gulshan', 'Banani', 'Uttara', 'Mirpur', 'Mohammadpur', 'Badda', 'Motijheel', 'Old Dhaka', 'Keraniganj', 'Savar', 'Dhamrai']
      },
      {
        name: 'Gazipur',
        nameBn: 'গাজীপুর',
        upazilas: ['Gazipur Sadar', 'Kaliakair', 'Kapasia', 'Sreepur', 'Kaliganj', 'Tongi']
      },
      {
        name: 'Narayanganj',
        nameBn: 'নারায়ণগঞ্জ',
        upazilas: ['Narayanganj Sadar', 'Bandar', 'Rupganj', 'Sonargaon', 'Araihazar']
      },
      {
        name: 'Tangail',
        nameBn: 'টাঙ্গাইল',
        upazilas: ['Tangail Sadar', 'Delduar', 'Ghatail', 'Gopalpur', 'Madhupur', 'Mirzapur', 'Nagarpur', 'Sakhipur', 'Kalihati', 'Basail', 'Bhuapur', 'Dhanbari']
      },
      {
        name: 'Faridpur',
        nameBn: 'ফরিদপুর',
        upazilas: ['Faridpur Sadar', 'Boalmari', 'Alfadanga', 'Madhukhali', 'Bhanga', 'Nagarkanda', 'Charbhadrasan', 'Sadarpur', 'Saltha']
      },
      {
        name: 'Manikganj',
        nameBn: 'মানিকগঞ্জ',
        upazilas: ['Manikganj Sadar', 'Singair', 'Shibalaya', 'Saturia', 'Harirampur', 'Ghior', 'Daulatpur']
      },
      {
        name: 'Munshiganj',
        nameBn: 'মুন্সীগঞ্জ',
        upazilas: ['Munshiganj Sadar', 'Sreenagar', 'Sirajdikhan', 'Louhajang', 'Tongibari', 'Gazaria']
      },
      {
        name: 'Narsingdi',
        nameBn: 'নরসিংদী',
        upazilas: ['Narsingdi Sadar', 'Palash', 'Belabo', 'Monohardi', 'Shibpur', 'Raipura']
      },
      {
        name: 'Kishoreganj',
        nameBn: 'কিশোরগঞ্জ',
        upazilas: ['Kishoreganj Sadar', 'Bhairab', 'Bajitpur', 'Katiadi', 'Pakundia', 'Karimganj', 'Tarail', 'Hossainpur', 'Kuliarchar', 'Mithamain', 'Nikli', 'Austagram', 'Itna']
      },
      {
        name: 'Rajbari',
        nameBn: 'রাজবাড়ী',
        upazilas: ['Rajbari Sadar', 'Goalanda', 'Pangsha', 'Baliakandi', 'Kalukhali']
      },
      {
        name: 'Gopalganj',
        nameBn: 'গোপালগঞ্জ',
        upazilas: ['Gopalganj Sadar', 'Kashiani', 'Kotalipara', 'Muksudpur', 'Tungipara']
      },
      {
        name: 'Madaripur',
        nameBn: 'মাদারীপুর',
        upazilas: ['Madaripur Sadar', 'Shibchar', 'Kalkini', 'Rajoir', 'Dasar']
      },
      {
        name: 'Shariatpur',
        nameBn: 'শরীয়তপুর',
        upazilas: ['Shariatpur Sadar', 'Damudya', 'Naria', 'Janjira', 'Bhedarganj', 'Gosairhat']
      }
    ]
  },
  {
    name: 'Chattogram',
    nameBn: 'চট্টগ্রাম',
    districts: [
      {
        name: 'Chattogram',
        nameBn: 'চট্টগ্রাম',
        upazilas: ['Pahartali', 'Panchlaish', 'Kotwali', 'Halishahar', 'Agrabad', 'Khulshi', 'Sitakunda', 'Mirsharai', 'Hathazari', 'Raozan', 'Fatikchhari', 'Patiya', 'Boalkhali', 'Anwara', 'Chandanaish', 'Lohagara', 'Banshkhali', 'Satkania', 'Sandwip']
      },
      {
        name: "Cox's Bazar",
        nameBn: 'কক্সবাজার',
        upazilas: ["Cox's Bazar Sadar", 'Ramu', 'Chakaria', 'Pekua', 'Kutubdia', 'Maheshkhali', 'Teknaf', 'Ukhia']
      },
      {
        name: 'Cumilla',
        nameBn: 'কুমিল্লা',
        upazilas: ['Cumilla Adarsha Sadar', 'Cumilla Sadar Dakshin', 'Barura', 'Brahmanpara', 'Burichang', 'Chandina', 'Chauddagram', 'Daudkandi', 'Debidwar', 'Homna', 'Laksam', 'Muradnagar', 'Nangalkot', 'Meghna', 'Titas', 'Monohargonj', 'Lalmai']
      },
      {
        name: 'Brahmanbaria',
        nameBn: 'ব্রাহ্মণবাড়িয়া',
        upazilas: ['Brahmanbaria Sadar', 'Ashuganj', 'Nasirnagar', 'Nabinagar', 'Sarail', 'Kasba', 'Akhaura', 'Bancharampur', 'Bijoynagar']
      },
      {
        name: 'Chandpur',
        nameBn: 'চাঁদপুর',
        upazilas: ['Chandpur Sadar', 'Faridganj', 'Haimchar', 'Haziganj', 'Kachua', 'Matlab Dakshin', 'Matlab Uttar', 'Shahrasti']
      },
      {
        name: 'Noakhali',
        nameBn: 'নোয়াখালী',
        upazilas: ['Noakhali Sadar', 'Begumganj', 'Chatkhil', 'Companiganj', 'Hatiya', 'Senbagh', 'Sonaimuri', 'Subarnachar', 'Kabirhat']
      },
      {
        name: 'Feni',
        nameBn: 'ফেনী',
        upazilas: ['Feni Sadar', 'Chhagalnaiya', 'Daganbhuiyan', 'Parshuram', 'Fulgazi', 'Sonagazi']
      },
      {
        name: 'Lakshmipur',
        nameBn: 'লক্ষ্মীপুর',
        upazilas: ['Lakshmipur Sadar', 'Raipur', 'Ramganj', 'Ramgati', 'Kamalnagar']
      },
      {
        name: 'Rangamati',
        nameBn: 'রাঙ্গামাটি',
        upazilas: ['Rangamati Sadar', 'Belaichhari', 'Bagaichhari', 'Barkal', 'Juraichhari', 'Kaptai', 'Kawkhali', 'Langadu', 'Naniarchar', 'Rajasthali']
      },
      {
        name: 'Bandarban',
        nameBn: 'বান্দরবান',
        upazilas: ['Bandarban Sadar', 'Alikadam', 'Lama', 'Naikhongchhari', 'Rowangchhari', 'Ruma', 'Thanchi']
      },
      {
        name: 'Khagrachhari',
        nameBn: 'খাগড়াছড়ি',
        upazilas: ['Khagrachhari Sadar', 'Dighinala', 'Panchhari', 'Lakshmichhari', 'Mahalchhari', 'Manikchhari', 'Matiranga', 'Ramgarh', 'Guimara']
      }
    ]
  },
  {
    name: 'Rajshahi',
    nameBn: 'রাজশাহী',
    districts: [
      {
        name: 'Rajshahi',
        nameBn: 'রাজশাহী',
        upazilas: ['Boalia', 'Motihar', 'Rajpara', 'Shah Makhdum', 'Godagari', 'Tanore', 'Mohanpur', 'Bagmara', 'Durgapur', 'Bagha', 'Charghat', 'Puthia']
      },
      {
        name: 'Bogura',
        nameBn: 'বগুড়া',
        upazilas: ['Bogura Sadar', 'Adamdighi', 'Dhunat', 'Dhupchanchia', 'Gabtali', 'Kahaloo', 'Nandigram', 'Sariakandi', 'Sahajanpur', 'Sherpur', 'Shibganj', 'Sonatala']
      },
      {
        name: 'Pabna',
        nameBn: 'পাবনা',
        upazilas: ['Pabna Sadar', 'Atgharia', 'Bera', 'Bhangura', 'Chatmohar', 'Faridpur', 'Ishwardi', 'Santhia', 'Sujanagar']
      },
      {
        name: 'Sirajganj',
        nameBn: 'সিরাজগঞ্জ',
        upazilas: ['Sirajganj Sadar', 'Belkuchi', 'Chauhali', 'Kamarkhanda', 'Kazipur', 'Raiganj', 'Shahjadpur', 'Tarash', 'Ullapara']
      },
      {
        name: 'Naogaon',
        nameBn: 'নওগাঁ',
        upazilas: ['Naogaon Sadar', 'Atrai', 'Badalgachhi', 'Dhamoirhat', 'Manda', 'Mohadevpur', 'Niamatpur', 'Patnitala', 'Porsha', 'Raninagar', 'Sapahar']
      },
      {
        name: 'Natore',
        nameBn: 'নাটোর',
        upazilas: ['Natore Sadar', 'Baraigram', 'Gurudaspur', 'Lalpur', 'Singra', 'Bagatipara', 'Naldanga']
      },
      {
        name: 'Chapainawabganj',
        nameBn: 'চাঁপাইনবাবগঞ্জ',
        upazilas: ['Chapainawabganj Sadar', 'Gomostapur', 'Nachole', 'Bholahat', 'Shibganj']
      },
      {
        name: 'Joypurhat',
        nameBn: 'জয়পুরহাট',
        upazilas: ['Joypurhat Sadar', 'Akkelpur', 'Kalai', 'Khetlal', 'Panchbibi']
      }
    ]
  },
  {
    name: 'Khulna',
    nameBn: 'খুলনা',
    districts: [
      {
        name: 'Khulna',
        nameBn: 'খুলনা',
        upazilas: ['Khulna Sadar', 'Sonadanga', 'Khalishpur', 'Daulatpur', 'Khan Jahan Ali', 'Batiaghata', 'Dacope', 'Dumuria', 'Dighalia', 'Koyra', 'Paikgachha', 'Phultala', 'Rupsha', 'Terokhada']
      },
      {
        name: 'Jashore',
        nameBn: 'যশোর',
        upazilas: ['Jashore Sadar', 'Abhaynagar', 'Bagherpara', 'Chaugachha', 'Jhikargachha', 'Keshabpur', 'Manirampur', 'Sharsha']
      },
      {
        name: 'Satkhira',
        nameBn: 'সাতক্ষীরা',
        upazilas: ['Satkhira Sadar', 'Assasuni', 'Debhata', 'Kalaroa', 'Kaliganj', 'Shyamnagar', 'Tala']
      },
      {
        name: 'Kushtia',
        nameBn: 'কুষ্টিয়া',
        upazilas: ['Kushtia Sadar', 'Kumarkhali', 'Daulatpur', 'Mirpur', 'Bheramara', 'Khoksa']
      },
      {
        name: 'Bagerhat',
        nameBn: 'বাগেরহাট',
        upazilas: ['Bagerhat Sadar', 'Chitalmari', 'Fakirhat', 'Kachua', 'Mollahat', 'Mongla', 'Morrelganj', 'Rampal', 'Sarankhola']
      },
      {
        name: 'Jhenaidah',
        nameBn: 'ঝিনাইদহ',
        upazilas: ['Jhenaidah Sadar', 'Harinakunda', 'Kaliganj', 'Kotchandpur', 'Maheshpur', 'Shailkupa']
      },
      {
        name: 'Chuadanga',
        nameBn: 'চুয়াডাঙ্গা',
        upazilas: ['Chuadanga Sadar', 'Alamdanga', 'Damurhuda', 'Jibannagar']
      },
      {
        name: 'Magura',
        nameBn: 'মাগুরা',
        upazilas: ['Magura Sadar', 'Mohammadpur', 'Shalikha', 'Sreepur']
      },
      {
        name: 'Meherpur',
        nameBn: 'মেহেরপুর',
        upazilas: ['Meherpur Sadar', 'Gangni', 'Mujibnagar']
      },
      {
        name: 'Narail',
        nameBn: 'নড়াইল',
        upazilas: ['Narail Sadar', 'Kalia', 'Lohagara']
      }
    ]
  },
  {
    name: 'Sylhet',
    nameBn: 'সিলেট',
    districts: [
      {
        name: 'Sylhet',
        nameBn: 'সিলেট',
        upazilas: ['Sylhet Sadar', 'Beanibazar', 'Bishwanath', 'Dakshin Surma', 'Fenchuganj', 'Golapganj', 'Gowainghat', 'Jaintiapur', 'Kanaighat', 'Companiganj', 'Zakiganj', 'Balaganj', 'Osmani Nagar']
      },
      {
        name: 'Moulvibazar',
        nameBn: 'মৌলভীবাজার',
        upazilas: ['Moulvibazar Sadar', 'Barlekha', 'Juri', 'Kamalganj', 'Kulaura', 'Rajnagar', 'Sreemangal']
      },
      {
        name: 'Habiganj',
        nameBn: 'হবিগঞ্জ',
        upazilas: ['Habiganj Sadar', 'Ajmiriganj', 'Bahubal', 'Baniachong', 'Chunarughat', 'Lakhai', 'Madhabpur', 'Nabiganj', 'Sayestaganj']
      },
      {
        name: 'Sunamganj',
        nameBn: 'সুনামগঞ্জ',
        upazilas: ['Sunamganj Sadar', 'Bishwamvarpur', 'Chhatak', 'Derai', 'Dharampasha', 'Dowarabazar', 'Jagannathpur', 'Jamalganj', 'Sullah', 'Tahirpur', 'Dakshin Sunamganj']
      }
    ]
  },
  {
    name: 'Barishal',
    nameBn: 'বরিশাল',
    districts: [
      {
        name: 'Barishal',
        nameBn: 'বরিশাল',
        upazilas: ['Barishal Sadar', 'Agailjhara', 'Babuganj', 'Bakerganj', 'Banaripara', 'Gaurnadi', 'Hizla', 'Mehendiganj', 'Muladi', 'Wazirpur']
      },
      {
        name: 'Patuakhali',
        nameBn: 'পটুয়াখালী',
        upazilas: ['Patuakhali Sadar', 'Bauphal', 'Dashmina', 'Galachipa', 'Kalapara', 'Mirzaganj', 'Rangabali', 'Dumki']
      },
      {
        name: 'Bhola',
        nameBn: 'ভোলা',
        upazilas: ['Bhola Sadar', 'Burhanuddin', 'Char Fasson', 'Daulatkhan', 'Lalmohan', 'Manpura', 'Tazumuddin']
      },
      {
        name: 'Pirojpur',
        nameBn: 'পিরোজপুর',
        upazilas: ['Pirojpur Sadar', 'Bhandaria', 'Kawkhali', 'Mathbaria', 'Nazirpur', 'Nesarabad', 'Zianagar']
      },
      {
        name: 'Barguna',
        nameBn: 'বরগুনা',
        upazilas: ['Barguna Sadar', 'Amtali', 'Bamna', 'Betagi', 'Patharghata', 'Taltali']
      },
      {
        name: 'Jhalokati',
        nameBn: 'ঝালকাঠি',
        upazilas: ['Jhalokati Sadar', 'Kathalia', 'Nalchhiti', 'Rajapur']
      }
    ]
  },
  {
    name: 'Rangpur',
    nameBn: 'রংপুর',
    districts: [
      {
        name: 'Rangpur',
        nameBn: 'রংপুর',
        upazilas: ['Rangpur Sadar', 'Badarganj', 'Gangachhara', 'Kaunia', 'Mithapukur', 'Pirgachha', 'Pirganj', 'Taraganj']
      },
      {
        name: 'Dinajpur',
        nameBn: 'দিনাজপুর',
        upazilas: ['Dinajpur Sadar', 'Birampur', 'Birganj', 'Biral', 'Bochaganj', 'Chirirbandar', 'Phulbari', 'Ghoraghat', 'Hakimpur', 'Kaharole', 'Khansama', 'Nawabganj', 'Parbatipur']
      },
      {
        name: 'Kurigram',
        nameBn: 'কুড়িগ্রাম',
        upazilas: ['Kurigram Sadar', 'Bhurungamari', 'Char Rajibpur', 'Chilmari', 'Phulbari', 'Nageshwari', 'Rajarhat', 'Raomari', 'Ulipur']
      },
      {
        name: 'Gaibandha',
        nameBn: 'গাইবান্ধা',
        upazilas: ['Gaibandha Sadar', 'Fulchhari', 'Gobindaganj', 'Palashbari', 'Sadullapur', 'Saghata', 'Sundarganj']
      },
      {
        name: 'Nilphamari',
        nameBn: 'নীলফামারী',
        upazilas: ['Nilphamari Sadar', 'Dimla', 'Domar', 'Jaldhaka', 'Kishoreganj', 'Syedpur']
      },
      {
        name: 'Thakurgaon',
        nameBn: 'ঠাকুরগাঁও',
        upazilas: ['Thakurgaon Sadar', 'Baliadangi', 'Haripur', 'Pirganj', 'Ranisankail']
      },
      {
        name: 'Panchagarh',
        nameBn: 'পঞ্চগড়',
        upazilas: ['Panchagarh Sadar', 'Atwari', 'Boda', 'Debiganj', 'Tetulia']
      },
      {
        name: 'Lalmonirhat',
        nameBn: 'লালমনিরহাট',
        upazilas: ['Lalmonirhat Sadar', 'Aditmari', 'Hatibandha', 'Kaliganj', 'Patgram']
      }
    ]
  },
  {
    name: 'Mymensingh',
    nameBn: 'ময়মনসিংহ',
    districts: [
      {
        name: 'Mymensingh',
        nameBn: 'ময়মনসিংহ',
        upazilas: ['Mymensingh Sadar', 'Bhaluka', 'Dhobaura', 'Fulbaria', 'Gaffargaon', 'Gauripur', 'Haluaghat', 'Ishwarganj', 'Muktagachha', 'Nandail', 'Phulpur', 'Trishal', 'Tara Khanda']
      },
      {
        name: 'Jamalpur',
        nameBn: 'জামালপুর',
        upazilas: ['Jamalpur Sadar', 'Baksiganj', 'Dewanganj', 'Islampur', 'Madarganj', 'Melandaha', 'Sarishabari']
      },
      {
        name: 'Netrokona',
        nameBn: 'নেত্রকোণা',
        upazilas: ['Netrokona Sadar', 'Atpara', 'Barhatta', 'Durgapur', 'Khaliajuri', 'Kalmakanda', 'Kendua', 'Madan', 'Mohanganj', 'Purbadhala']
      },
      {
        name: 'Sherpur',
        nameBn: 'শেরপুর',
        upazilas: ['Sherpur Sadar', 'Jhenaigati', 'Nakla', 'Nalitabari', 'Sreebardi']
      }
    ]
  }
];

export function calculateDeliveryFee(districtName: string): { fee: number; estimatedDays: string; isFreeEligible: boolean } {
  const lower = districtName.toLowerCase().trim();
  if (lower === 'dhaka') {
    return { fee: 60, estimatedDays: '1-2 Days (Express)', isFreeEligible: true };
  } else if (['gazipur', 'narayanganj', 'manikganj', 'munshiganj'].includes(lower)) {
    return { fee: 90, estimatedDays: '2-3 Days', isFreeEligible: true };
  } else {
    return { fee: 130, estimatedDays: '3-5 Days (Nationwide Courier)', isFreeEligible: true };
  }
}
