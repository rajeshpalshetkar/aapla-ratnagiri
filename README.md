# आपला रत्नागिरी

रत्नागिरी जिल्ह्यासाठी HTML, CSS, JavaScript आणि JSON आधारित responsive digital information app.

## स्थानिक चाचणी
JSON fetch वापरले असल्याने file:// मधून उघडू नका. टर्मिनलमध्ये `python -m http.server 8000` चालवा आणि http://localhost:8000 उघडा.

## GitHub Pages
Settings → Pages → Deploy from a branch → main → /(root).

## गावांची अधिकृत यादी आयात
1. `admin/village-import.html` उघडा (GitHub Pages प्रकाशित झाल्यानंतर) किंवा स्थानिक सर्व्हरवर चालवा.
2. MAH LGD Web Services मधून मिळालेली JSON फाईल निवडा.
3. तपासणी अहवाल पाहून `villages.json` डाउनलोड करा.
4. डाउनलोड केलेली फाईल `data/villages.json` च्या जागी अपलोड करून Commit करा.

आयात साधन जिल्हा LGD कोड 492, 9 तालुक्यांचे LGD कोड, गाव LGD कोड, डुप्लिकेट व अज्ञात तालुका कोड तपासते. प्रक्रिया ब्राउझरमध्ये होते; डेटा बाह्य सर्व्हरवर पाठवला जात नाही. आयातीनंतर नोंदींची मानवी पडताळणी आवश्यक आहे.

## डेटा स्रोत
- MAH LGD: https://mahavillages.mahabhumi.gov.in/all_list.php
- MAH LGD Web Services: https://mahavillages.mahabhumi.gov.in/pdf/LGD%20WebServices.pdf
- Ratnagiri District: https://ratnagiri.gov.in/en/administrative-setup/

अधिकृत जिल्हा संकेतस्थळावर 1,543 तर MAH LGD निर्देशिकेत 1,540 गावांची संख्या दिसते. दोन्ही आकडे वेगवेगळ्या अधिकृत स्रोतांतील असल्याने पडताळणीशिवाय एकच अंतिम आकडा दाखवू नये.

हा स्वतंत्र सार्वजनिक माहिती प्रकल्प आहे; शासकीय अधिकृत पोर्टल नाही.
