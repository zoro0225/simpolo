const crypto = require('crypto');
const key = 'abcdefghijklmnop';
const alg = 'des-ede-cbc';
const cskey = 'QUJDREVGR0g=';

export class AesEncryption {

  AesKey: string = "";
  AesIV: string = "";

  init() {
    this.AesKey = 'ABCDEFGHJKLMNOPQRSTUVWXYZABCDEF';
    this.AesIV = 'ABCDEFGHIJKLMNOP';
  }

  static encrypt(text1: any) {
    
    try {
      var text = JSON.stringify(text1);
      var crypto = require('crypto');
      var alg = 'des-ede-cbc';
      var key1 = new Buffer(key, 'utf-8');
      var iv = new Buffer('QUJDREVGR0g=', 'base64');    //This is from c# cipher iv

      var cipher = crypto.createCipheriv(alg, key1, iv);
      var encoded = cipher.update(text, 'ascii', 'base64');
      encoded += cipher.final('base64');
      return encoded;
    }
    catch {
      return 0;
    }
  }
  
  static encryptLogin(text: any) {
    try {
      var crypto = require('crypto');
      var alg = 'des-ede-cbc';
      var key1 = new Buffer(key, 'utf-8');
      var iv = new Buffer('QUJDREVGR0g=', 'base64');    //This is from c# cipher iv

      var cipher = crypto.createCipheriv(alg, key1, iv);
      var encoded = cipher.update(text, 'ascii', 'base64');
      encoded += cipher.final('base64');
      return encoded;
    }
    catch {
      return 0;
    }
  }

  static decrypt(text: string): any {
    try {
      var key1 = new Buffer(key, 'utf-8');
      var iv = new Buffer(cskey, 'base64');    //This is from c# cipher iv
      var encrypted = new Buffer(text, 'base64');
      var decipher = crypto.createDecipheriv(alg, key1, iv);
      var decoded = decipher.update(encrypted, 'binary', 'ascii');
      decoded += decipher.final('ascii');
      return decoded;
    }
    catch {
      return -1;
    }
  }

}