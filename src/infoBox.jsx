import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './infoBox.css';

export default function InfoBox({ info }) {

    const INIT_URL = "https://images.unsplash.com/photo-1562155618-e1a8bc2eb04f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600";



    return (
        <div className="InfoBox">
            
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="Weather Image"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info?.city ?? info?.name ?? 'Unknown'}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', component: "span" }}>
            {/* Support multiple possible keys from different parts of the app/api */}
            {
              (() => {
                const feels = info?.feels_like ?? info?.['feels like'] ?? info?.main?.feels_like;
                const humidity = info?.humidity ?? info?.main?.humidity ?? '—';
                const description = info?.description ?? info?.weather ?? (info?.weather?.[0]?.description) ?? '—';
                const minT = info?.temperature_min ?? info?.['min temperature'] ?? info?.main?.temp_min;
                const maxT = info?.temperature_max ?? info?.['max temperature'] ?? info?.main?.temp_max;

                const fmt = (v) => (typeof v === 'number' ? v.toFixed(1) : v ?? '—');

                return (
                  <>
                    <p>Feels Like: {fmt(feels)} °C</p>
                    <p>Humidity: {fmt(humidity)} %</p>
                    <p>Description: {description}</p>
                    <p>Min Temperature: {fmt(minT)} °C</p>
                    <p>Max Temperature: {fmt(maxT)} °C</p>
                  </>
                );
              })()
            }
        </Typography>
      </CardContent>
    </Card>
        </div>
    );
}
