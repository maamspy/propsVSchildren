import Image from "next/image";
import type { User } from "@/data/users";

export function UserCard({ user }: { user: User }) {
  return (
    <div className="row">
      <Image
        className="avatar"
        src={user.imageUrl}
        alt={user.name}
        width={44}
        height={44}
      />
      <div className="meta">
        <span className="name">{user.name}</span>
        <span className="role">{user.role}</span>
      </div>
    </div>
  );
}
