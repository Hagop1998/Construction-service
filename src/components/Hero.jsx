import React from "react";
import { Flex, Button, Box, chakra, shouldForwardProp, Image } from "@chakra-ui/react";
import { isValidMotionProp, motion } from "framer-motion";
import backgroundimg from "../assets/background.png";
import { slideUpVariants, zoomInVariants } from "../components/animation";

const MotionBox = chakra(motion.div, {
    shouldForwardProp: (prop) =>
        isValidMotionProp(prop) || shouldForwardProp(prop),
});
const MotionText = chakra(motion.p, {
    shouldForwardProp: (prop) =>
        isValidMotionProp(prop) || shouldForwardProp(prop),
});

const Hero = () => {
    return (
        <Flex
            id="hero"
            w="100vw"
            minH={{ base: "400px", lg: "700px" }}
            align="center"
            justify="center"
            px={{ base: 4, lg: 20 }}
            py={{ base: 10, lg: 0 }}
            bg="black"
            position="relative"
            backgroundImage={`url(${backgroundimg})`}
            backgroundSize="cover"
            backgroundRepeat={"no-repeat"}
            backgroundPosition="center"
        >
            <Box
                position="absolute"
                top="0"
                left="0"
                w="100%"
                h="100%"
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                pt={{base: 10, lg: 0}}
                pb={{ base: "15px" }}
                zIndex={2}
                textAlign="center"
                gap={{ base: "10px", lg: 0 }}
            >
                <MotionText
                    fontSize={{ base: "md", sm: "xl", md: "2xl", lg: "3xl" }}
                    fontWeight="bold"
                    color="black"
                    bg="white"
                    opacity={0.7}
                    px={4}
                    py={2}
                    borderRadius="md"
                    mt={{ base: 8, md: 0 }}
                    mb={{ base: 2, md: 4 }}
                    maxW="90vw"
                    variants={slideUpVariants}
                    style={{ backdropFilter: "blur(2px)" }}
                >
                    From Demo to Dream – We Build It All
                </MotionText>
                <Button
                    as="a"
                    href="tel:647-888-9989"
                    bg="#1A202C"
                    color="white"
                    _hover={{
                        color: "black",
                        background: "white",
                        transform: "translateY(-2px)",
                        boxShadow: "lg"
                    }}
                    rounded="md"
                    px={{base : 4 , lg: 8}}
                    py={6}
                    fontSize={{base : "sm", lg: "lg"}}
                    fontWeight="bold"
                    transition="all 0.2s"
                >
                    Call Us Now
                </Button>
            </Box>
            {/* Right: Image */}
            <MotionBox
                flex="1"
                display="flex"
                alignItems="flex-end"
                justifyContent="flex-end"
                maxW={{ base: "100%", md: "50%" }}
                pl={{ base: 0, md: 10 }}
                mt={{ base: 8, md: 0 }}
                initial="hidden"
                whileInView="visible"
                variants={zoomInVariants}
            >
                {/* <Image
                    src={heroImg}
                    alt="Hero"
                    maxH={{ base: "200px", md: "400px", lg: "500px" }}
                    w="auto"
                    objectFit="contain"
                /> */}
            </MotionBox>
        </Flex>
    );
};

export default Hero;