# AWS S3 Image Resizer Using Node.js and Sharp

## Introduction
This project demonstrates the use of Amazon Web Services (AWS) and Node.js to build an image processing application. The application retrieves an image stored in Amazon S3, resizes it programmatically using the Sharp image processing library, uploads the resized image back to S3, and saves a local copy on the developer’s machine. The goal of the project is to showcase secure programmatic access to AWS services using IAM, interaction with Amazon S3 using the AWS SDK, and server-side image manipulation using Node.js

## Technologies Used
Node.js - Server-side JavaScript runtime
AWS SDK for JavaScript (v2) - Programmatic access to AWS services
Amazon S3 - Cloud object storage
AWS IAM - Identity and Access Management
Sharp - Image resizing and processing
Visual Studio Code - Development environment

## AWS Services Configuration
### Amazon S3
A general-purpose S3 bucket named assign04orion was created in the US East (Ohio – us-east-2) region. The original image (NiLDoXAM.PNG) was uploaded to the root of the bucket. A folder named resized/ was used to store the resized image.
### IAM (Identity and Access Management)
An IAM user named Orion was used for programmatic access. The user has AdministratorAccess, allowing full interaction with S3. Access keys (Access Key ID and Secret Access Key) were generated and securely stored. Credentials were configured locally using environment variables.
### Application Architecture
The Node.js application authenticates with AWS using IAM credentials.
The application fetches an image from Amazon S3 using getObject.
The image is processed and resized to 200 × 200 pixels using Sharp.
The resized image is uploaded back to Amazon S3 using putObject.
The resized image is saved locally in a directory named Resized.

## Implementation
### Key Configuration
Bucket Name: assign04orion
Region: us-east-2
Original Image: NiLDoXAM.PNG
Resized Image Key: resized/NiLDoXAM_200x200.png
### Core Logic
fetchImage() retrieves the image from S3.
resizeImage() resizes the image using Sharp.
uploadResizedImage() uploads the resized image back to S3.
saveImageLocally() stores the resized image on the local machine.
main() orchestrates the entire workflow.

## Testing and Results
### Execution
The application was executed using the command node index.js. The terminal displayed Done ✅, the resized image was successfully uploaded to s3://assign04orion/resized/NiLDoXAM_200x200.png, and a local copy was saved at  Resized/NiLDoXAM_200x200.png. The image dimensions were verified to be 200 × 200 pixels.
### Security Considerations
The S3 bucket blocks all public access. Programmatic access is controlled via IAM credentials, AWS credentials were not hardcoded in the source code, and environment variables were used to securely store sensitive information.