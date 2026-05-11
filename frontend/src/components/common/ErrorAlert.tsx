import { Alert, Box } from '@mui/material';

interface Props {
  message: string;
}

export default function ErrorAlert({ message }: Props) {
  return (
    <Box mt={2}>
      <Alert severity="error">{message}</Alert>
    </Box>
  );
}
