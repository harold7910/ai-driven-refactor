import { type Page, type Locator } from '@playwright/test';
import {
  FILE_INPUT,
  SUBMIT_BUTTON,
  UPLOADED_FILES,
  PAGE_HEADER,
} from '../locators/file-upload.locators';

export class FileUploadPage {
  readonly page: Page;
  readonly fileInput: Locator;
  readonly submitButton: Locator;
  readonly uploadedFiles: Locator;
  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fileInput = page.locator(FILE_INPUT);
    this.submitButton = page.locator(SUBMIT_BUTTON);
    this.uploadedFiles = page.locator(UPLOADED_FILES);
    this.header = page.locator(PAGE_HEADER);
  }

  async goto(): Promise<void> {
    await this.page.goto('/upload');
  }

  async uploadFile(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.submitButton.click();
  }

  async getHeaderText(): Promise<string> {
    return (await this.header.textContent()) ?? '';
  }

  async getUploadedFileName(): Promise<string> {
    return (await this.uploadedFiles.textContent()) ?? '';
  }

  async getSubmitButtonValue(): Promise<string> {
    return (await this.submitButton.getAttribute('value')) ?? '';
  }
}
