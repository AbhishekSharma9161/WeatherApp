import { AlertCircle, ExternalLink } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ApiKeySetup() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-800 dark:text-amber-200">
            <AlertCircle className="h-5 w-5" />
            API Key Required
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>OpenWeatherMap API Key Not Configured</AlertTitle>
            <AlertDescription>
              To use this weather app, you need to set up an OpenWeatherMap API key.
            </AlertDescription>
          </Alert>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 dark:text-white">How to set up your API key:</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li>
                Get a free API key from OpenWeatherMap
                <Button variant="link" className="h-auto p-0 ml-2" asChild>
                  <a 
                    href="https://openweathermap.org/api" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    Sign up here <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </li>
              <li>Once you have your API key, you can:</li>
              <li className="ml-4">• Ask the developer to configure it for you</li>
              <li className="ml-4">• Or set the environment variable <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">VITE_OPENWEATHER_API_KEY</code></li>
            </ol>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>For demonstration purposes:</strong> The app is set up and ready to use once an API key is configured. 
              The interface and all functionality are complete!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
