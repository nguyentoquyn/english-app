package app.wiuedu.learn

import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.ln
import kotlin.math.sqrt

internal fun JSONArray.entries()=(0 until length()).map{getJSONObject(it)}
private fun wordsOf(text:String)=Regex("[a-z']+").findAll(text.lowercase().replace('’','\'').replace('‘','\'')).map{it.value}.toList()
private val common="a an the i please can could would like have to for in my some what it of is with do me just you i'd we on and by at".split(" ").toSet()

internal fun classifyReply(options:List<JSONObject>,text:String):Int{
    val tokens=wordsOf(text)
    val query=tokens.toSet()-setOf("maybe","prefer","thanks","i")
    val examples=options.flatMapIndexed{i,o->
        val phrases=o.getJSONArray("examples")
        (listOf(o.getString("line"))+(0 until phrases.length()).map{phrases.getString(it)}).map{i to wordsOf(it)}
    }
    examples.firstOrNull{it.second==tokens}?.let{return it.first}
    if(tokens.any{it in listOf("no","not","never","don't","can't","instead","or")})return -1
    val docs=examples.filterNot{"no" in it.second}.map{it.first to it.second.toSet()}
    fun mass(terms:Set<String>)=terms.sumOf{term->
        val weight=ln((docs.size+1.0)/(1+docs.count{term in it.second}))+1
        weight*weight
    }
    val scores=DoubleArray(options.size)
    for((index,terms) in docs){
        val shared=query.intersect(terms)
        if(shared.none{term->term !in common && docs.none{it.first!=index && term in it.second}})continue
        scores[index]=maxOf(scores[index],mass(shared)/sqrt(mass(terms)*mass(query)))
    }
    return scores.indices.singleOrNull{scores[it]>0}?.takeIf{scores[it]>=.28}?:-1
}


internal fun correction(rule:JSONArray,text:String):String? {
    val words=wordsOf(text)
    for(i in words.indices){
        val word=words[i]
        if(word !in rule.getString(0).split("|")) continue
        if(words.getOrNull(i-1) in listOf("did","does","can","could","should","must","will") && words.getOrNull(i+1) in listOf("go","have"))continue
        val offset=if(word in listOf("did","does") && words.getOrNull(i+1) in listOf("he","she","it","they","you","we","i"))2 else 1
        if(words.getOrNull(i+offset) !in rule.getString(1).split("|"))continue
        val original=words.subList(i,i+offset+1)
        val suggestion=if(word=="listen") "listen to music" else
            (original.dropLast(1)+rule.getString(2)).joinToString(" ").trim().replace(Regex("^i "), "I ")
        return original.joinToString(" ")+" → "+suggestion
    }
    return null
}

internal fun detectErrors(rules:JSONArray,text:String):List<JSONArray> =
    (0 until rules.length()).map{rules.getJSONArray(it)}.filter{correction(it,text)!=null}
