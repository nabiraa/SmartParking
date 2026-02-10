import Tesseract from 'tesseract.js';

export const performOCR = async (imageFile) => {
    try {

        const result = await Tesseract.recognize(
            imageFile,
            'eng',
            { logger: m => console.log(m) }
        );

        return result.data.text;
    } catch (error) {
        console.error("Error: OCR processing:", error);
        return "Detection Failed";
    }
};



// import Tesseract from 'tesseract.js';

// export const recognizeLicensePlate = async (imagePath) => {
//     try {
//     const { data: { text } } = await Tesseract.recognize(imageSource, 'eng');
//     return text.trim(); 
//   } catch (error) {
//     console.error("OCR Error:", error);
//     return null;
//   }
// };