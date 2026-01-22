import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/quiz')({
  component: QuizComponent,
})

function QuizComponent() {
  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-screen">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <Card className="w-[350px]">
          <CardHeader>
            <CardTitle>Défi Mémoire du Jour</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p>Quel était le code du portail noté hier ?</p>
            <Button>Afficher la réponse</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}