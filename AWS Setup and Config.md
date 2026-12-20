# AWS Setup and Configuration Cheat Sheet

These lecture notes are not intended to replace the videos. They serve as a cheat sheet for students who want to quickly review the AWS configuration steps or check whether they missed a step. They can also help navigate changes to the AWS console UI since the course was recorded.

## Create and configure an S3 bucket

1. In the AWS Management Console, use the search bar to find **S3**.
2. Select **Create bucket**.
3. Specify an AWS Region.
4. Enter a unique bucket name and select **Create bucket**.
5. Select the bucket you created from the bucket list.
6. Open **Properties**.
7. Scroll to **Static website hosting**, select **Edit**, and enable static website hosting.
8. Enter `index.html` in the **Index document** field, then select **Save changes**.
9. Open **Permissions**.
10. Under **Block all public access**, select **Edit** and clear the **Block all public access** checkbox.
11. Select **Save changes**, type `confirm` in the confirmation field, and select **Confirm**.
12. Find **Bucket policy** and select **Edit**.
13. Select **Policy generator**.
14. Set **Policy type** to **S3 Bucket Policy**.
15. Set **Principal** to `*`.
16. Set **Action** to **Get Object**.
17. Copy the S3 bucket ARN into the ARN field and append `/*`.

    For example: `arn:aws:s3:::mfe-dashboard/*`

18. Select **Add Statement**, then select **Generate Policy**.
19. Copy the generated policy into the policy editor.
20. Select **Save changes**.

## Set up CloudFront

1. In the AWS Management Console, use the search bar to find **CloudFront**.
2. Select **Create distribution**.
3. Set **Origin domain** to your S3 bucket.
4. In **Default cache behavior**, set **Viewer protocol policy** to **Redirect HTTP to HTTPS**.
5. Scroll down and select **Create distribution**.
6. After the distribution has finished creating, select it from the list.
7. Under **Settings**, select **Edit**.
8. Find **Default root object** and enter `/container/latest/index.html`.
9. Select **Save changes**.
10. Open **Error pages** and select **Create custom error response**.
11. Set **HTTP error code** to **403: Forbidden**.
12. Set **Customize error response** to **Yes**.
13. Set **Response page path** to `/container/latest/index.html`.
14. Set **HTTP Response Code** to **200: OK**.

## Create an IAM user

1. Search for **IAM** in the AWS Management Console.
2. In the left sidebar, under **Access Management**, select **Users**.
3. Select **Create user**.
4. Enter a name in the **User name** field.
5. Select **Next**.
6. Select **Attach policies directly**.
7. Search for and select `AmazonS3FullAccess` and `CloudFrontFullAccess`.
8. Select **Next**, then select **Create user**.
9. Select the new IAM user from the users list.
10. Open **Security credentials** and scroll to **Access keys**.
11. Select **Create access key**.
12. Select **Command Line Interface (CLI)**.
13. Scroll down, select the acknowledgement checkbox, and select **Next**.
14. Copy or download the Access Key ID and Secret Access Key for deployment.
