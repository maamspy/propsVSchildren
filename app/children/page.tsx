import Link from "next/link";
import { UserCard } from "@/components/UserCard";
import { users } from "@/data/users";

type ListLayoutProps = {
  children: React.ReactNode;
};

function ListLayout({ children }: ListLayoutProps) {
  return <div className="list">{children}</div>;
}

export default function index() {
  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <span className="badge">Version B [Children]</span>
          <h1 className="title">Flexible UI blob</h1>
        </div>

        <ListLayout>
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </ListLayout>

        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/props">Props version</Link>
        </nav>
      </div>
    </div>
  );
}
