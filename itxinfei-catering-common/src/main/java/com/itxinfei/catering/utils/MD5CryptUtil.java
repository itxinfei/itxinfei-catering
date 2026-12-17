package com.itxinfei.catering.utils;
import org.apache.commons.codec.digest.DigestUtils;
import org.apache.commons.codec.digest.Md5Crypt;

import java.util.UUID;


public class MD5CryptUtil {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(MD5CryptUtil.class);

	public static String getSalts(String password) {
		String[] salts = password.split("\\$");
		if (salts.length < 1) {
			return "";
		}
		String mysalt = "";
		for (int i = 1; i < 3; i++) {
			mysalt += "$" + salts[i];
		}
		mysalt += "$";
		return mysalt;
	}
    
	public static void main(String[] args) {
		//摘要
		log.info("{}", DigestUtils.md5Hex("admin"+System.currentTimeMillis()));
		
		log.info("{}", DigestUtils.md5Hex("admin"+System.currentTimeMillis()));
		
		log.info("---------{}", UUID.randomUUID());
		
		log.info("{}", Md5Crypt.md5Crypt("admin".getBytes()));
		log.info("{}", Md5Crypt.md5Crypt("admin".getBytes()));

	}

}
