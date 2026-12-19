import type { MutableRefObject } from 'react';
import type { ChatRunContext } from '../../Execution/runContext';
import type { IAgentScopeRuntimeWebUIMessage } from '../../types';

export interface ChatControllerCurrentQA {
  request?: IAgentScopeRuntimeWebUIMessage;
  response?: IAgentScopeRuntimeWebUIMessage;
  abortController?: AbortController;
  activeRequestId: number;
  activeSessionId?: string;
  /** Public Run id associated with the active request, when externally orchestrated. */
  activeRunId?: string;
  /**
   * Request id of an in-flight direct submission (input box, no public Run).
   * Set while the submission owns the transport — including the window after
   * dispatch but before backend acceptance — and cleared when it settles.
   * Reconnect/resume must not abort it.
   */
  directSubmitRequestId?: number;
  execution?: ChatRunContext;
  activeQueueSessionId?: string;
  cancelRequestedRequestId?: number;
}

export type ChatControllerCurrentQARef =
  MutableRefObject<ChatControllerCurrentQA>;

export function findGeneratingResponse(
  messages: IAgentScopeRuntimeWebUIMessage[],
) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message.role === 'assistant' && message.msgStatus === 'generating') {
      return message;
    }
  }
}
