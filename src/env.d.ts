/// <reference types="vite/client" />

declare global {
  interface Window {
    Telegram: {
      WebApp: {
        ready(): void
        expand(): void
        initData: string
        initDataUnsafe: unknown

        sendData(data: string): void

        MainButton: {
          show(): void
          hide(): void
          setText(text: string): void
          onClick(cb: () => void): void
          offClick(cb: () => void): void
        }

        BackButton: {
          show(): void
          hide(): void
          onClick(cb: () => void): void
          offClick(cb: () => void): void
        }

        HapticFeedback: {
          impactOccurred(
            style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'
          ): void
        }

        colorScheme: 'light' | 'dark'
      }
    }
  }
}

export {}
