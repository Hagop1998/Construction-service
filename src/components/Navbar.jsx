import { Box, Flex, Button, Stack, Image, IconButton, useDisclosure, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerBody } from '@chakra-ui/react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { HamburgerIcon } from '@chakra-ui/icons';
import Logo from "../assets/logo.svg?react";

const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const location = useLocation();
  const navigate = useNavigate();

  const handleProjectsClick = () => {
    onClose();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById("projeects");
        if (section) {
          const yOffset = -70; 
          const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 400);
    } else {
      setTimeout(() => {
        const section = document.getElementById("projeects");
        if (section) {
          const yOffset = -70; 
          const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <Box bg="#F4F7FA" px={6} py={3} shadow="sm" position="sticky" top="0" zIndex="1000">
      <Flex
        width={"100%"}
        h="60px"
        alignItems="center"
        justifyContent="space-between"
      >
        <RouterLink to="/">
          <Flex alignItems="center">
            <Logo style={{ height: "40px", width: "auto" }} />
          </Flex>
        </RouterLink>

        <Stack
          direction="row"
          spacing={6}
          align="center"
          display={{ base: "none", md: "flex" }}
        >
          <Button as={RouterLink} to="/" variant="ghost" _hover={{ color: "#004AAC", background: "#EDF2F7" }} fontWeight="medium">
            Home
          </Button>
          <Button as={RouterLink} to="/services" variant="ghost" _hover={{ color: "#004AAC", background: "#EDF2F7" }} fontWeight="medium">
            Services
          </Button>
          <Button as={RouterLink} to="/about" variant="ghost" _hover={{ color: "#004AAC", background: "#EDF2F7" }} fontWeight="medium">
            About
          </Button>
          <Button as={RouterLink} to="/contact" variant="ghost" _hover={{ color: "#004AAC", background: "#EDF2F7" }} fontWeight="medium">
            Contact
          </Button>
        </Stack>

        <IconButton
          aria-label="Open menu"
          icon={<HamburgerIcon />}
          display={{ base: "flex", md: "none" }}
          border="none"
          _focus={{ boxShadow: "none", border: "none", outline: "none" }}
          onClick={onOpen}
          variant="ghost"
          fontSize="2xl"
        />

        <Drawer placement="right" onClose={onClose} isOpen={isOpen}>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerCloseButton border="none" _focus={{ boxShadow: "none", border: "none", outline: "none" }} />
            <Box mt={3} textAlign="center">
              <Logo style={{ height: "40px", width: "auto", margin: "0 auto", borderRadius: "8px" }} />
            </Box>
            <DrawerBody>
              <Stack spacing={6} mt={12}>
                <Button as={RouterLink} to="/" variant="ghost" onClick={onClose}>
                  Home
                </Button>
                <Button as={RouterLink} to="/services" variant="ghost" onClick={onClose}>
                  Services
                </Button>
                <Button variant="ghost" onClick={handleProjectsClick}>
                  Our Projects
                </Button>
                <Button as={RouterLink} to="/about" variant="ghost" onClick={onClose}>
                  About
                </Button>
                <Button as={RouterLink} to="/contact" variant="ghost" onClick={onClose}>
                  Contact
                </Button>
              </Stack>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </Flex>
    </Box>
  );
};

export default Navbar;
