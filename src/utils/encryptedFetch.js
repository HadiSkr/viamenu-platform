// src/utils/encryptedFetch.js
import JSEncrypt from 'jsencrypt';

const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArKPqz0aUt1//7h5JpNgB
FZMKhYy01IIS3Lk8KzuLc7wp6kYCUH2UMME+e6lOBAs0HwN5Gtkd7LjTZ/AgMakS
HlEHg1LGHMl1llOXRfRFmeRr1Nhjp1c7IKmK7zlFv6SXUwdNl+BG4gVSnRNwogt8
3XdC6PgrMjqv82smXtZMKAbBtPTkN2k5Ko6YAULBmRqoRCmVzS9dH4rhJAhMMKEg
d6ejgjTqflngbkCgZszRwPUy0AlRYV5sehA2aLYlmWuaFo7r4HTrtmX8RLE85Ai3
kiFOMu+noH7vNM+BaSA3x8ulqv3RlVevHOhweq8g8DH4dGhssqprUalPOSVsl3Dy
7QIDAQAB
-----END PUBLIC KEY-----`;

const originalFetch = window.fetch;

export async function encryptedFetch(input, init = {}) {
  const options = {...init};
  
  if (['POST', 'PUT', 'PATCH'].includes(options.method?.toUpperCase())) {
    try {
      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(PUBLIC_KEY);
      
      // Handle cases with and without body
      let encrypted;
      if (options.body) {
        const bodyObj = typeof options.body === 'string' ? 
                       JSON.parse(options.body) : 
                       options.body;
        encrypted = encryptor.encrypt(JSON.stringify(bodyObj));
      } else {
        encrypted = encryptor.encrypt("");
      }
      
      console.log("encrypted",encrypted);
      if (!encrypted) throw new Error('Encryption failed');
      console.log("encrypted2",encrypted);
      options.body = JSON.stringify({
        data: encrypted 
      });
      
      options.headers = {
        'Content-Type': 'application/json',
        ...options.headers
      };
    } catch (error) {
      console.error('Encryption error:', error);
      throw error;
    }
  }
  
  return originalFetch(input, options);
}