import { type Locator } from '@playwright/test';

export async function waitForActionToComplete(message: Locator): Promise<void> {
  await message.waitFor({ state: 'visible' });
}
