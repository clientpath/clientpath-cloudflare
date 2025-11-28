import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Store, Handshake } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 px-4 py-12">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Choose your business type
        </h1>
        <p className="text-xl text-gray-600">
          We have ready-made campaigns, messages, and daily routines built exactly for you.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Individual Seller */}
        <Card className="hover:shadow-xl transition-shadow">
          <CardHeader>
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <CardTitle className="text-2xl">Individual Seller</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">Car salesperson, insurance broker, real-estate agent, coach, therapist, freelancer</p>
            <ul className="text-left text-sm space-y-2">
              <li>✓ Personal brand campaigns</li>
              <li>✓ Simple follow-up sequences</li>
              <li>✓ Look big while working alone</li>
            </ul>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
              Select → Start in 5 minutes
            </Button>
          </CardContent>
        </Card>

        {/* Small B2C Business */}
        <Card className="hover:shadow-xl transition-shadow">
          <CardHeader>
            <Store className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <CardTitle className="text-2xl">Small B2C Business</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">Restaurant, bakery, grocery store, beauty salon, gym, retail shop, aesthetic center</p>
            <ul className="text-left text-sm space-y-2">
              <li>✓ Bring new clients every day</li>
              <li>✓ Make them come back automatically</li>
              <li>✓ No marketing team needed</li>
            </ul>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
              Select → First repeat client
            </Button>
          </CardContent>
        </Card>

        {/* Small B2B Business */}
        <Card className="hover:shadow-xl transition-shadow">
          <CardHeader>
            <Handshake className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <CardTitle className="text-2xl">Small B2B Business</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">Commercial agent, distributor, consulting firm, logistics company, industrial supplier</p>
            <ul className="text-left text-sm space-y-2">
              <li>✓ Long-cycle pipeline management</li>
              <li>✓ Professional proposals & follow-up</li>
              <li>✓ Strong relationship continuity</li>
            </ul>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
              Select → Close your first deal
            </Button>
          </CardContent>
        </Card>
      </div>

      <p className="text-center text-gray-500 mt-16">
        You can change this later — we’ll guide you every step of the way.
      </p>
    </div>
  )
}