"use client";

import Image from "next/image";
import {Heading, Link, Text, Code, Flex, Box} from "@chakra-ui/core";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <Heading as="h1" size="xl" className="text-zinc-950 dark:text-zinc-50">
            Welcome to <Link color="teal.500" href="https://nextjs.org">Next.js</Link> with the App Router and Tailwind CSS!
          </Heading>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <Text fontSize="xl" mt="2">Looking for a starting point or more instructions? <Code>app/page.tsx</Code> </Text>
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <Flex flexWrap="wrap" alignItems="center" justifyContent="center" maxW="800px">
          <Box as="a" href="https://nextjs.org/docs" p="6" m="4" borderWidth="1px" rounded="lg" flexBasis={["auto", "45%"]} _hover={{ boxShadow: "lg" }}>
            <Heading as="h3" size="lg" mb="2">Documentation &rarr;</Heading>
            <Text fontSize="lg">Find in-depth information about Next.js features and API.</Text>
          </Box>
        </Flex>
      </main>
    </div>
  );
}
