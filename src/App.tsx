import { Button, Header, Link, Text } from "@jamsr-ui/react";
import { Logo } from "./components/Logo";
import GradientBlinds from "./components/GradientBlends";
import { BackgroundGridIcon } from "./components/Icons";

function App() {
  return (
    <>
      <Header>
        <Logo />
        <div className="flex items-center gap-4 font-semibold">
          <Link href="#">Home</Link>
          <Link href="#">Docs</Link>
        </div>
      </Header>

      <main className="w-full h-[700px] z-0 relative bg-[#080012]">
        <GradientBlinds
          gradientColors={["#FF9FFC", "#5227FF"]}
          angle={20}
          noise={0.5}
          blindCount={12}
          blindMinWidth={60}
          spotlightRadius={0.5}
          spotlightSoftness={1}
          spotlightOpacity={1}
          mouseDampening={0.15}
          distortAmount={0}
          shineDirection="left"
          mixBlendMode="lighten"
        />

        <div className="absolute top-0 left-0 flex items-center justify-center flex-col w-full h-full z-1 pointer-events-none text-center">
          <Button
            size="md"
            startContent={<BackgroundGridIcon />}
            variant="outlined"
            className="text-foreground font-semibold"
          >
            New Background
          </Button>

          <Text as="h1" variant="h1" className="text-5xl mt-4 max-w-[18ch]">
            Smooth gradients make everything better
          </Text>

          <div className="flex items-center gap-4 mt-8">
            <Button>Get Started</Button>
            <Button variant="outlined">Learn More</Button>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
