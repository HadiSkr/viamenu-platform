// src/utils/cryptoUtils.js
import JSEncrypt from 'jsencrypt';
import CryptoJS from 'crypto-js';

const RSA_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArKPqz0aUt1//7h5JpNgB
FZMKhYy01IIS3Lk8KzuLc7wp6kYCUH2UMME+e6lOBAs0HwN5Gtkd7LjTZ/AgMakS
HlEHg1LGHMl1llOXRfRFmeRr1Nhjp1c7IKmK7zlFv6SXUwdNl+BG4gVSnRNwogt8
3XdC6PgrMjqv82smXtZMKAbBtPTkN2k5Ko6YAULBmRqoRCmVzS9dH4rhJAhMMKEg
d6ejgjTqflngbkCgZszRwPUy0AlRYV5sehA2aLYlmWuaFo7r4HTrtmX8RLE85Ai3
kiFOMu+noH7vNM+BaSA3x8ulqv3RlVevHOhweq8g8DH4dGhssqprUalPOSVsl3Dy
7QIDAQAB
-----END PUBLIC KEY-----`;

const AES_KEY = "ThisIsA32ByteKeyForAES256!@#zxsx"; 

// RSA Encryption (for requests)
export function encryptWithRSA(data) {
  const encryptor = new JSEncrypt();
  encryptor.setPublicKey(RSA_PUBLIC_KEY);
  return encryptor.encrypt(JSON.stringify(data));
}

// AES Decryption (for responses)
export function decryptWithAES(encryptedBase64) {
  try {
    // Direct decrypt without separate Base64 parsing
    const decrypted = CryptoJS.AES.decrypt(
      encryptedBase64,
      CryptoJS.enc.Utf8.parse(AES_KEY),
      {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      }
    );
    
    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Decryption failed:', error);
    throw error;
  }
}