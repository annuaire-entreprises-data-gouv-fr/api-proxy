export class RedisStorageException extends Error {
  name: string;
  constructor({ name = "RedisStorageException", message = "" }) {
    super(message);
    this.name = name;
  }
}
