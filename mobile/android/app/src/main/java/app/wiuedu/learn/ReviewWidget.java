package app.wiuedu.learn;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class ReviewWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        new Thread(() -> {
            ProgressDb db = new ProgressDb(context);
            String due = db.dueWord();
            String[] lines = due.split("\n", 2);
            for (int id : ids) {
                RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_review);
                views.setTextViewText(R.id.widget_word, lines[0]);
                views.setTextViewText(R.id.widget_vi, lines.length > 1 ? lines[1] : "Mở Wiuedu để học thẻ này");
                Intent open = new Intent(context, MainActivity.class);
                open.putExtra("mode", "local");
                open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                PendingIntent pending = PendingIntent.getActivity(context, id, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                views.setOnClickPendingIntent(R.id.widget_root, pending);
                manager.updateAppWidget(id, views);
            }
        }).start();
    }

    public static void refresh(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, ReviewWidget.class));
        if (ids.length == 0) return;
        new ReviewWidget().onUpdate(context, manager, ids);
    }
}
