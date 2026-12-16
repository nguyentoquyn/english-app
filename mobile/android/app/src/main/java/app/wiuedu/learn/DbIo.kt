package app.wiuedu.learn

import kotlinx.coroutines.asCoroutineDispatcher
import kotlinx.coroutines.withContext
import java.util.concurrent.Executors

internal object DbIo {
    private val executor = Executors.newSingleThreadExecutor()
    private val dispatcher = executor.asCoroutineDispatcher()

    fun launch(block: () -> Unit) {
        executor.execute(block)
    }

    suspend fun <T> await(block: () -> T): T = withContext(dispatcher) { block() }
}
