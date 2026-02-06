const AWS = require("aws-sdk");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const s3 = new AWS.S3({ region: "us-east-2" });

const bucketName = "assign04orion";
const imageKey = "NiLDoXAM.PNG";                 // must match S3 exactly
const resizedKey = "resized/NiLDoXAM_200x200.png";

const localFolder = "Resized";
const localFileName = "NiLDoXAM_200x200.png";

const fetchImage = async () => {
  const data = await s3.getObject({ Bucket: bucketName, Key: imageKey }).promise();
  return data.Body;
};

const resizeImage = async (imageBuffer) => {
  return sharp(imageBuffer).resize(200, 200).png().toBuffer();
};

const uploadResizedImage = async (imageBuffer) => {
  await s3.putObject({
    Bucket: bucketName,
    Key: resizedKey,
    Body: imageBuffer,
    ContentType: "image/png",
  }).promise();
};

const saveImageLocally = async (imageBuffer) => {
  if (!fs.existsSync(localFolder)) fs.mkdirSync(localFolder);
  fs.writeFileSync(path.join(localFolder, localFileName), imageBuffer);
};

const main = async () => {
  try {
    const originalImage = await fetchImage();
    const resizedImage = await resizeImage(originalImage);
    await uploadResizedImage(resizedImage);
    await saveImageLocally(resizedImage);
    console.log("Done ✅");
  } catch (err) {
    console.error("Error:", err);
  }
};

main();
