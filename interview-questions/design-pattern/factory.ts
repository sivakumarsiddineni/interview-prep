interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string): void {
    console.log(`Sending email notification with message: ${message}`);
  }
}

class SmsNotification implements Notification {
  send(message: string): void {
    console.log(`Sending SMS notification with message: ${message}`);
  }
}

class NotificationFactory {
  static createNotification(type: string): Notification {
    if (type === "email") {
      return new EmailNotification();
    } else if (type === "sms") {
      return new SmsNotification();
    } else {
      throw new Error("Invalid notification type");
    }
  }
}