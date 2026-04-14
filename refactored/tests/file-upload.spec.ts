import path from 'path';
import { test, expect } from '../src/fixtures';
import {
  UPLOAD_SUCCESS_HEADER,
  UPLOAD_BUTTON_VALUE,
  SAMPLE_FILE_NAME,
} from '../src/constants/file-upload.constants';

test.describe('File Upload Page', () => {
  test('Verify success message is shown when uploading a valid file', async ({ fileUploadPage }) => {
    const filePath = path.resolve(__dirname, '..', '..', 'test-data', 'sample.txt');
    await fileUploadPage.uploadFile(filePath);
    const header = await fileUploadPage.getHeaderText();
    expect(header).toBe(UPLOAD_SUCCESS_HEADER);
    const uploadedFile = await fileUploadPage.getUploadedFileName();
    expect(uploadedFile).toContain(SAMPLE_FILE_NAME);
  });

  test('Verify upload button is visible when navigating to the upload page', async ({ fileUploadPage }) => {
    await expect(fileUploadPage.submitButton).toBeVisible();
    const buttonValue = await fileUploadPage.getSubmitButtonValue();
    expect(buttonValue).toBe(UPLOAD_BUTTON_VALUE);
  });

  test('Verify file input is visible when navigating to the upload page', async ({ fileUploadPage }) => {
    await expect(fileUploadPage.fileInput).toBeVisible();
  });
});
