import prismaClient from "db/client";

export default async function Home() {
  const users = await prismaClient.user.findMany();
  
  return (
    <div className="bg-slate-200">
      { users.length > 0 ?
        users.map((user) => (
          <div key={user.id}>
              <span>{user.id} </span>
              <span>{user.username} </span>
              <span>{user.password} </span>
          </div>
        )) : <p>No user found</p>
      }
    </div>
  );
}
// export const revalidate = 60;
// or
// export const dynamic = 'force-dynamic'
