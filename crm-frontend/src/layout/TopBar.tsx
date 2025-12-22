import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const TopBar: React.FC = () => {
  return (
    <AppBar
      position="static"
      color="default"
      elevation={1}
      className="topbar"
      sx={{
        bgcolor: "#111827",
        color: "#f9fafb",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "56px !important",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
            شرکت پردازش ابری فوژان
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2">علی اولیائی</Typography>
          <IconButton size="small" sx={{ color: "#e5e7eb" }}>
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
