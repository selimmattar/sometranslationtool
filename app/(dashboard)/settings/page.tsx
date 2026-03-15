import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-slate-500">Manage your account and organization settings</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="organization">Organization</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-semibold text-slate-900">Profile Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input id="first" label="First Name" defaultValue="John" />
              <Input id="last" label="Last Name" defaultValue="Doe" />
            </div>
            <Input id="email" label="Email" type="email" defaultValue="john@company.com" />
            <div className="flex justify-end">
              <Button>Save Profile</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="organization">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-semibold text-slate-900">Organization</h3>
            <Input id="org-name" label="Organization Name" defaultValue="Acme Corp" />
            <Input id="org-slug" label="Slug" defaultValue="acme-corp" />
            <div className="flex justify-end">
              <Button>Save</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="integrations">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="font-semibold text-slate-900">Bitbucket Integration</h3>
            <p className="text-sm text-slate-500">
              Connect your Bitbucket account to sync translation files from repositories.
            </p>
            <Button variant="outline">
              Connect Bitbucket
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
