export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp?: number;
}

export type ChatStatus =
  | "idle"
  | "submitted"
  | "submitting"
  | "receiving"
  | "error";

export interface UseChatOpts {
  apiUrl: string;
  chatId: string;
  initialMessages?: Message[];
}

export interface PureMessagesProps {
  messages: Message[];
  status?: string;
}
