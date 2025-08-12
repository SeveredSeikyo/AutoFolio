import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FaGithub } from "react-icons/fa";

export function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Recipe Sharing Platform</CardTitle>
        <CardDescription>
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button className="w-full">
            <FaGithub/> Github
        </Button>
      </CardFooter>
    </Card>
  )
}
