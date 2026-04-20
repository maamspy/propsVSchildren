import Link from "next/link";
import { UserCard } from "@/components/UserCard";
import { users, type User } from "@/data/users";

type ListLayoutProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey: (item: T, index: number) => string | number;
};

function ListLayout<T>({ items, renderItem, getKey }: ListLayoutProps<T>) {
  return (
    <div className="list">
      {items.map((item, i) => (
        <div key={getKey(item, i)}>{renderItem(item, i)}</div>
      ))}
    </div>
  );
}

export default function index() {
  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <span className="badge">Version A [Props]</span>
          <h1 className="title">Typed data pipeline</h1>
        </div>

        <ListLayout<User>
          items={users}
          getKey={(user) => user.id}
          renderItem={(user) => <UserCard user={user} />}
        />

        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/children">Children version</Link>
        </nav>
      </div>
    </div>
  );
}
