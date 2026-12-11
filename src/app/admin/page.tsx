
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  
const demoRequests = await prisma.demoRequest.findMany({
  where: {
    status: {
      not: "completed",
    },
  },
  orderBy: {
    createdAt: "desc",
  },
});
const enquiries = await prisma.enquiry.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });


  return <AdminDashboard demoRequests={demoRequests} enquiries={enquiries} />;
}
