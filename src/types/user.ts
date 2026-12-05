
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  avatarUrl: string;

  values: {
    kids: string;
    money: string;
    religion: string;
    lifestyle: string;
  };
}
