import { Link } from "@tanstack/react-router";
import { AppScreen } from "@/navigation/app-screen";
import { Button } from "@/components/alma";

export function HomeScreen() {
  return (
    <AppScreen
      title="Home"
      trailing={
        <Button asChild variant="ghost" size="sm">
          <Link to="/design-system">Design System</Link>
        </Button>
      }
    />
  );
}
