import { Entity } from '$lib/shared/domain/Entity';

export type UserRole = 'admin' | 'driver' | 'user';

interface UserProps {
  name: string;
  nipnik: string;
  email?: string;
  role: UserRole;
  divisi?: string;
  phone?: string;
  avatar?: string;
  token?: string;
}

export class User extends Entity<string> {
  private props: UserProps;

  constructor(id: string, props: UserProps) {
    super(id);
    this.props = props;
  }

  get name():   string            { return this.props.name; }
  get nipnik(): string            { return this.props.nipnik; }
  get email():  string | undefined{ return this.props.email; }
  get role():   UserRole          { return this.props.role; }
  get divisi(): string | undefined{ return this.props.divisi; }
  get phone():  string | undefined{ return this.props.phone; }
  get token():  string | undefined{ return this.props.token; }

  isAdmin():  boolean { return this.props.role === 'admin'; }
  isDriver(): boolean { return this.props.role === 'driver'; }
  isUser():   boolean { return this.props.role === 'user'; }

  /** Dashboard route based on role */
  get dashboardRoute(): string {
    const map: Record<UserRole, string> = {
      admin:  '/admin/dashboard',
      driver: '/driver/dashboard',
      user:   '/user/dashboard',
    };
    return map[this.props.role];
  }
}
