import { useEffect, useState } from "react";
import api from "../../../api/axios";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
} from "@mui/material";

function ProductsStock() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" mb={2}>
        Gestion du Stock
      </Typography>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Nom du Produit</TableCell>
              <TableCell>U.M</TableCell>
              <TableCell>Catégorie</TableCell>
              <TableCell>Quantité</TableCell>
              <TableCell>Prix Achat</TableCell>
              <TableCell>Prix Vente (Kg)</TableCell>
              <TableCell>Prix Vente (Pièce)</TableCell>
              <TableCell>Seuil de Stock</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.unit_of_measure || "Kg"}</TableCell>
                <TableCell>{p.category || "-"}</TableCell>
                <TableCell>{p.quantity}</TableCell>
                <TableCell>{p.purchase_price} DA</TableCell>
                <TableCell>{p.sale_price_kg} DA (Kg)</TableCell>
                <TableCell>{p.sale_price_piece} DA (Pièce)</TableCell>
                <TableCell>{p.alert_quantity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default ProductsStock;
