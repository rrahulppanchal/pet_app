import { Pagination as MuiPagination, Stack, Typography } from "@mui/material";

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.pages <= 1) {
    return null;
  }

  const { page, pages } = pagination;

  return (
    <Stack spacing={1} alignItems="center" sx={{ mt: 3 }}>
      <Typography variant="body2" color="text.secondary">
        Page {page} of {pages}
      </Typography>
      <MuiPagination
        count={pages}
        page={page}
        onChange={(_, value) => onPageChange(value)}
        color="primary"
      />
    </Stack>
  );
};

export default Pagination;
