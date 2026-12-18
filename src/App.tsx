import { CheckCircle2, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="text-center">
          <Monitor className="mx-auto mb-4 h-12 w-12 text-blue-700" />

          <CardTitle className="text-2xl font-bold text-slate-900">
            Centro Cultural Don Bosco
          </CardTitle>

          <p className="text-sm text-slate-500">
            Sistema Integral de Gestión Institucional
          </p>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
            <CheckCircle2 className="h-6 w-6 text-green-700" />

            <div>
              <p className="font-semibold text-green-800">
                Frontend operativo
              </p>

              <p className="text-sm text-green-700">
                React, TypeScript y Tailwind CSS.
              </p>
            </div>
          </div>

          <Button className="w-full bg-blue-700 hover:bg-blue-800">
            Sistema CCDB — Desarrollo
          </Button>

          <p className="text-center text-xs text-slate-500">
            Versión inicial 0.0.1
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default App