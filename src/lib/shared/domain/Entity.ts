/**
 * Base Entity class for Domain Driven Design.
 * Every entity must have a unique identifier.
 */
export abstract class Entity<T> {
  protected readonly _id: T;

  protected constructor(id: T) {
    this._id = id;
  }

  public get id(): T {
    return this._id;
  }

  /**
   * Compare equality by identifier.
   */
  public equals(object?: Entity<T>): boolean {
    if (object === null || object === undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!(object instanceof Entity)) {
      return false;
    }

    return this._id === object._id;
  }
}
