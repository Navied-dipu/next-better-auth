'use client'
import { signOut, useSession } from "@/lib/auth-client";
import { Button, Link } from "@heroui/react";


export default function Navbar() {
  const { data, isPending } = useSession()
  if (isPending) {
    return <div>Loading...</div>
  }
  const user = data?.user
  return (
    <div><nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          {/* <Logo /> */}
          <p className="font-bold">ACME</p>
        </div>
        <ul className="flex items-center gap-4">
          <li><Link href="/">Home</Link></li>

        </ul>
        <div>
          {
            user ? <><p>Welcome, {user.name}</p>
              <button variant="outline" onClick={() => signOut()}>Logout</button>
            </>
              : <>   <Link href={"/auth/signin"}><Button variant="primary">SignIn</Button></Link>
                <Link href={"/auth/signup"}><Button veriten="primary">SignUp</Button></Link></>

          }
        </div>
      </header>

    </nav>
    </div>
  )
}
