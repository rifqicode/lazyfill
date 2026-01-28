const CONFIG = {
  fieldMappings: {
    email: {
      keywords: ['email', 'e-mail', 'mail', 'surel'],
      data: [
        'qa.tester@example.com',
        'testing@gmail.com',
        'dev.user@test.com',
        'john.doe@example.com',
        'jane.smith@test.io',
        'developer@sandbox.com',
        'quality.assurance@test.net',
        'test.user123@gmail.com',
        'demo.account@example.org',
        'staging.user@test.dev'
      ]
    },
    
    phone: {
      keywords: ['phone', 'tel', 'mobile', 'telefon', 'handphone', 'hp', 'telepon', 'nohp', 'no_hp', 'nomor'],
      data: [
        '08123456789',
        '081234567890',
        '085612345678',
        '087898765432',
        '089876543210',
        '081298765432',
        '085387654321',
        '087712349876',
        '089123456789',
        '081345678901'
      ]
    },
    
    name: {
      keywords: ['name', 'nama', 'fullname', 'full_name', 'full-name', 'namalengkap'],
      data: [
        'John Doe',
        'Jane Smith',
        'Ahmad Rizki',
        'Siti Nurhaliza',
        'Budi Santoso',
        'Dewi Lestari',
        'Eko Prasetyo',
        'Rina Wijaya',
        'Farhan Abdullah',
        'Putri Andini'
      ]
    },
    
    firstName: {
      keywords: ['firstname', 'first_name', 'first-name', 'fname', 'namadepan'],
      data: [
        'John',
        'Jane',
        'Ahmad',
        'Siti',
        'Budi',
        'Dewi',
        'Eko',
        'Rina',
        'Farhan',
        'Putri'
      ]
    },
    
    lastName: {
      keywords: ['lastname', 'last_name', 'last-name', 'lname', 'surname', 'namabelakang'],
      data: [
        'Doe',
        'Smith',
        'Rizki',
        'Nurhaliza',
        'Santoso',
        'Lestari',
        'Prasetyo',
        'Wijaya',
        'Abdullah',
        'Andini'
      ]
    },
    
    address: {
      keywords: ['address', 'street', 'alamat', 'jalan', 'addr'],
      data: [
        'Jl. Sudirman No. 123',
        'Jl. Gatot Subroto No. 456',
        'Jl. Thamrin No. 789',
        'Jl. Kuningan Raya No. 101',
        'Jl. Casablanca No. 202',
        '123 Main Street',
        '456 Oak Avenue',
        '789 Pine Road',
        'Jl. Ahmad Yani No. 321',
        'Jl. Diponegoro No. 654'
      ]
    },
  },
  
  getValue(identifier, profileValue) {
    const configKey = Object.keys(this.fieldMappings).find((key) => {
      const field = this.fieldMappings[key];
      const isMatch = field.keywords.some(keyword => 
        identifier.toLowerCase().includes(keyword.toLowerCase())
      );

      if (isMatch) {
        return true;
      }
      return false;
    });

    if (!configKey) {
      return null;
    }

    const configKeyValue = this.fieldMappings[configKey];
    if (profileValue && profileValue[configKey] != null) {
      return profileValue[configKey];
    }
    
    const values = configKeyValue.data;
    return values[Math.floor(Math.random() * values.length)];
  },
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
